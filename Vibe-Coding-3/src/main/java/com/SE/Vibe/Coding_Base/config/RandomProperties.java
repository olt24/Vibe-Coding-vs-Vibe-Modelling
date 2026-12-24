package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** The {@code ftdt.random.*} settings. */
@ConfigurationProperties("ftdt.random")
public class RandomProperties {

	/** The seed of the random generator; null, as for an empty value, means a random one. */
	private Long seed;

	public Long getSeed() {
		return seed;
	}

	public void setSeed(Long seed) {
		this.seed = seed;
	}
}
