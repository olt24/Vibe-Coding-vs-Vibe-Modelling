package com.SE.Vibe.Coding_Base.web;

import java.util.List;

import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class TwinController {

	private final LiveTwinStore twins;

	public TwinController(LiveTwinStore twins) {
		this.twins = twins;
	}

	/** @return the six live twins in process order */
	@GetMapping("/twins")
	public List<LiveTwin> twins() {
		return twins.all();
	}
}
