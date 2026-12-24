package com.SE.Vibe.Coding_Base;

import com.SE.Vibe.Coding_Base.config.HomeFolderRedaction;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class VibeCodingBaseApplication {

	public static void main(String[] args) {
		// First, before anything can write a path to the console (MAI-1).
		HomeFolderRedaction.install();
		SpringApplication.run(VibeCodingBaseApplication.class, args);
	}

}
