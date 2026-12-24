package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/** Registers the {@code ftdt.*} configuration records. */
@Configuration
@EnableConfigurationProperties({ MqttProperties.class, DatabaseProperties.class })
public class ConfigurationBindings {
}
