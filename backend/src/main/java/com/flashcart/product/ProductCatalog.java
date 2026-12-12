package com.flashcart.product;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.List;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;

@Component
public class ProductCatalog {
    private final List<Product> products;

    public ProductCatalog(ObjectMapper objectMapper, ResourceLoader resourceLoader) {
        Resource seed = resourceLoader.getResource("classpath:products.json");
        try (InputStream input = seed.getInputStream()) {
            products = List.copyOf(objectMapper.readValue(input, new TypeReference<>() {}));
        } catch (IOException exception) {
            throw new UncheckedIOException("Unable to load the seeded product catalogue.", exception);
        }
    }

    public List<Product> findAll() {
        return products;
    }
}
