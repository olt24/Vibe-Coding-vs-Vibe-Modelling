package com.SE.Vibe.Coding_Base;

import org.springframework.beans.BeansException;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class VibeCodingBaseApplication {

	public static void main(String[] args) {
		try {
			SpringApplication.run(VibeCodingBaseApplication.class, args);
		} catch (BeansException startupFailure) {
			// Spring has already reported the failure. Left to devtools, the process would end with status 0
			// and "gradle bootRun" would report success.
			System.exit(1);
		}
	}

}
