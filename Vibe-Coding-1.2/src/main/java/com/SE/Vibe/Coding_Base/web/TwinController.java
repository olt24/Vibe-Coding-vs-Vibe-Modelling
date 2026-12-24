package com.SE.Vibe.Coding_Base.web;

import java.util.List;

import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Read access to the live twins. */
@RestController
public class TwinController {

	private final LiveTwins liveTwins;

	public TwinController(LiveTwins liveTwins) {
		this.liveTwins = liveTwins;
	}

	/** The six live twins in process order. */
	@GetMapping("/api/twins")
	public List<TwinSnapshot> twins() {
		return liveTwins.all();
	}
}
