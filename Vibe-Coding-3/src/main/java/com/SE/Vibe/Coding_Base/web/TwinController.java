package com.SE.Vibe.Coding_Base.web;

import java.util.List;

import com.SE.Vibe.Coding_Base.live.LiveTwinView;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class TwinController {

	private final TwinRegistry registry;

	public TwinController(TwinRegistry registry) {
		this.registry = registry;
	}

	/** The six live twins in process order. */
	@GetMapping("/twins")
	public List<LiveTwinView> twins() {
		return registry.all().stream().map(LiveTwinView::of).toList();
	}
}
