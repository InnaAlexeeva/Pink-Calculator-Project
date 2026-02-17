package com.calculator;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/calc")
@CrossOrigin(origins = "*")
public class CalculatorController {

    private final Calculator calculator = new Calculator();

    @GetMapping
    public ResponseEntity<?> calculateGet(@RequestParam String expression) {
        try {
            double result = calculator.calculate(expression);
            return ResponseEntity.ok(Map.of("result", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping
    public ResponseEntity<?> calculatePost(@RequestBody Map<String, String> body) {
        try {
            String expression = body.get("expression");
            double result = calculator.calculate(expression);
            return ResponseEntity.ok(Map.of("result", result));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}