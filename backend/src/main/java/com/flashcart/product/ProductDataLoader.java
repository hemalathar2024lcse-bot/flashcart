package com.flashcart.product;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.stereotype.Component;

/**
 * Fills the products table from products.json the first time the app starts.
 * If the table already has data, it does nothing.
 */
@Component
public class ProductDataLoader implements CommandLineRunner {

    private final ProductRepository repository;
    private final ObjectMapper objectMapper;
    private final ResourceLoader resourceLoader;

    public ProductDataLoader(ProductRepository repository,
                             ObjectMapper objectMapper,
                             ResourceLoader resourceLoader) {
        this.repository = repository;
        this.objectMapper = objectMapper;
        this.resourceLoader = resourceLoader;
    }

    @Override
    public void run(String... args) {
        if (repository.count() > 0) {
            return;
        }
        Resource seed = resourceLoader.getResource("classpath:products.json");
        try (InputStream input = seed.getInputStream()) {
            List<Product> products = objectMapper.readValue(input, new TypeReference<List<Product>>() {});
            for (int i = 0; i < products.size(); i++) {
                products.get(i).setDisplayOrder(i);
            }
            repository.saveAll(products);
        } catch (IOException exception) {
            throw new UncheckedIOException("Unable to load the seeded product catalogue.", exception);
        }
    }
}
