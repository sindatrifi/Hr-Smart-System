package com.example.employeemodule.Repository;

import com.example.employeemodule.entity.AnalyseMessagee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PredictionItemRepository extends JpaRepository<AnalyseMessagee, Long> {
    List<AnalyseMessagee> findByIdTest(String idTest);

}

