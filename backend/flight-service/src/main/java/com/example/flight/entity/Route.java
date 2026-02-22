package com.example.flight.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.UUID;

@Document(collection = "routes")
@CompoundIndex(name = "uk_routes_src_dest", def = "{'source': 1, 'destination': 1}", unique = true)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Route {

    @Id
    private String id;

    private String source;
    private String destination;
    private boolean connecting;
    private String via; // can be null for direct

    public static String newId() {
        return UUID.randomUUID().toString();
    }
}

