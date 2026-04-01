package com.swirfcase.productservice.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "categories")
@Data @AllArgsConstructor @NoArgsConstructor @Builder
public class Category {
    @Id
    private String id;
    private String code;
    private String name;
    private String icon;
}