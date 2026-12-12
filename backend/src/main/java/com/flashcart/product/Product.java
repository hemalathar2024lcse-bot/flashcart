package com.flashcart.product;

import java.util.List;

public record Product(
        String id,
        String name,
        String brand,
        String category,
        String audience,
        int price,
        int mrp,
        double rating,
        int reviews,
        String emoji,
        String tint,
        List<String> tags,
        String image) {
    public Product {
        tags = List.copyOf(tags);
    }
}
