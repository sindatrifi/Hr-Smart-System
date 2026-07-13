package com.example.employeemodule.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
public class AnalyseDiscussion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String employeeName;
    private LocalDateTime analyzedAt;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "prediction_result_id") // clé étrangère dans PredictionItem
    private List<AnalyseMessagee> predictions;



    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDateTime getAnalyzedAt() {
        return analyzedAt;
    }

    public void setAnalyzedAt(LocalDateTime analyzedAt) {
        this.analyzedAt = analyzedAt;
    }

    public List<AnalyseMessagee> getPredictions() {
        return predictions;
    }

    public void setPredictions(List<AnalyseMessagee> predictions) {
        this.predictions = predictions;
    }

    // getters/setters
}
