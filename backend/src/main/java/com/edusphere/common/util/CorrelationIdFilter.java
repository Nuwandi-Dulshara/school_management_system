package com.edusphere.common.util;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.slf4j.MDC;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
public class CorrelationIdFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        String incoming = request.getHeader(CorrelationIdUtils.HEADER_NAME);
        String correlationId = CorrelationIdUtils.resolveOrGenerate(incoming);

        request.setAttribute(CorrelationIdUtils.REQUEST_ATTRIBUTE, correlationId);
        response.setHeader(CorrelationIdUtils.HEADER_NAME, correlationId);
        MDC.put(CorrelationIdUtils.MDC_KEY, correlationId);

        try {
            filterChain.doFilter(request, response);
        } finally {
            MDC.remove(CorrelationIdUtils.MDC_KEY);
        }
    }
}

