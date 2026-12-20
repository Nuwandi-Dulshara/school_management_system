package com.edusphere.security;

import java.util.Optional;

/**
 * Architectural boundary for resolving the current authenticated actor.
 * Full JWT authentication, RBAC roles, and multi-school tenant context
 * are scheduled for Phase 02.
 */
public interface AuthenticationFacade {

    Optional<String> getCurrentActorIdentifier();

    boolean isAuthenticated();
}

