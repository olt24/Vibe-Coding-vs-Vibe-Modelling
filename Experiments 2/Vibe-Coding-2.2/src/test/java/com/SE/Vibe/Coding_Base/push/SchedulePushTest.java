package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import com.SE.Vibe.Coding_Base.scheduling.ScheduleRequest;
import com.SE.Vibe.Coding_Base.scheduling.ScheduleService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDate;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** A schedule change reaches a WebSocket client as a `schedules` message without data. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:schedulepushtest;DB_CLOSE_DELAY=-1")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class SchedulePushTest {

	@LocalServerPort
	int port;
	@Autowired
	ScheduleService service;
	@Autowired
	PushSessions sessions;

	@Test
	void creatingAScheduleSendsASchedulesMessage() throws Exception {
		LinkedBlockingQueue<JsonNode> messages = new LinkedBlockingQueue<>();
		TextWebSocketHandler handler = new TextWebSocketHandler() {
			@Override
			public void handleTextMessage(WebSocketSession s, TextMessage m) throws Exception {
				messages.add(new ObjectMapper().readTree(m.getPayload()));
			}
		};
		new StandardWebSocketClient().doHandshake(handler, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		long deadline = System.currentTimeMillis() + 3000;
		while (sessions.size() < 1 && System.currentTimeMillis() < deadline) {
			Thread.sleep(5);
		}
		service.create(new ScheduleRequest("x", "highBay", LocalDate.of(2027, 1, 1), 1, "hours", 1, "days"));
		JsonNode message = null;
		long end = System.currentTimeMillis() + 2000;
		while (System.currentTimeMillis() < end) {
			JsonNode m = messages.poll(100, TimeUnit.MILLISECONDS);
			if (m != null && m.get("type").asText().equals("schedules")) {
				message = m;
				break;
			}
		}
		assertNotNull(message, "no schedules message within 2 s");
		assertEquals(0, message.get("data").size());
	}
}
