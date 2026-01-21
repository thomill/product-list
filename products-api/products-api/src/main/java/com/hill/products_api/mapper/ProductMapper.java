package com.hill.products_api.mapper;

import com.hill.products_api.model.dto.ProductDTO;
import com.hill.products_api.model.entity.Product;

public class ProductMapper {

    public static ProductDTO mapToProductDTO(Product product) {
        ProductDTO productDTO = new ProductDTO();
        productDTO.setId(product.getId());
        productDTO.setProductName(product.getProductName());
        return productDTO;
    }

    public static Product mapToProductEntity(ProductDTO productDTO) {
        Product product = new Product();
        product.setProductName(productDTO.getProductName());
        return product;
    }
}
