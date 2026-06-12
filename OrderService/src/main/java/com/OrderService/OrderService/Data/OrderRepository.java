package com.OrderService.OrderService.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    // ✅ CORRECT JPQL: Use the Entity Class name 'Order'
    @Query("SELECT o FROM Order o JOIN FETCH o.items WHERE o.userId = :userId")
    List<Order> findOrdersWithItemsByUserId(@Param("userId") Long userId);

    // Also correct the second query for consistency
    @Query("SELECT o FROM Order o JOIN FETCH o.items WHERE o.id = :orderId AND o.userId = :userId")
    Optional<Order> findByIdAndUserIdWithItems(@Param("orderId") Long orderId, @Param("userId") Long userId);
}