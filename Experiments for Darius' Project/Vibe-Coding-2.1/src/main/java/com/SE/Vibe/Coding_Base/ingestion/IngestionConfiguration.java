package com.SE.Vibe.Coding_Base.ingestion;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableConfigurationProperties(MqttSettings.class)
public class IngestionConfiguration {
}
