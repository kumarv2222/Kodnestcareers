package com.kodnestcareers;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class KodNestCareersApplication {

    public static void main(String[] args) {
        SpringApplication.run(KodNestCareersApplication.class, args);
    }
}
