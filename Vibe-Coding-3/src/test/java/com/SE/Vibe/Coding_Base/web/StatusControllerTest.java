package com.SE.Vibe.Coding_Base.web;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.SE.Vibe.Coding_Base.ingestion.MessageCounts;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.ingestion.MqttSubscriber;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(StatusController.class)
class StatusControllerTest {

	@Autowired
	private MockMvc mvc;

	@MockBean
	private MqttSubscriber subscriber;

	@MockBean
	private MessageProcessor processor;

	@Test
	void reportsUpAndNotConnectedBeforeAnyMessage() throws Exception {
		when(processor.counts()).thenReturn(new MessageCounts(0, 0, 0));

		mvc.perform(get("/api/status"))
				.andExpect(status().isOk())
				.andExpect(content().json(
						"{\"status\":\"UP\",\"mqtt\":{\"connected\":false,\"received\":0,\"applied\":0,\"ignored\":0}}",
						true));
	}

	@Test
	void reportsTheConnectionAndTheCounts() throws Exception {
		when(subscriber.isConnected()).thenReturn(true);
		when(processor.counts()).thenReturn(new MessageCounts(31_911, 30_000, 1_911));

		mvc.perform(get("/api/status"))
				.andExpect(status().isOk())
				.andExpect(content().json("{\"status\":\"UP\",\"mqtt\":"
						+ "{\"connected\":true,\"received\":31911,\"applied\":30000,\"ignored\":1911}}", true));
	}
}
