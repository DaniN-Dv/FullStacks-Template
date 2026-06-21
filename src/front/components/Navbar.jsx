import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location]);

    return (
        <nav className={`navbar navbar-expand-md premium-navbar ${scrolled ? "premium-navbar-scrolled" : ""}`}>
            <div className="container">
                <Link to="/" className="brand-container">
                    <div className="brand-logo-container">
                        <i className="fa-solid fa-shapes" />
                    </div>
                    <span className="brand-text">Margon</span>
                </Link>

                <button
                    className="navbar-toggler-premium d-md-none"
                    type="button"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle navigation"
                >
                    <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`} />
                </button>

                <div className={`collapse navbar-collapse justify-content-end ${mobileMenuOpen ? "show" : ""}`} style={mobileMenuOpen ? { display: "block" } : {}}>
                    <div className="navbar-nav align-items-md-center gap-2 mt-3 mt-md-0">
                        <Link to="/" className={`nav-link nav-link-premium ${location.pathname === "/" ? "active" : ""}`}>
                            <i className="fa-solid fa-house" />
                            <span>Inicio</span>
                        </Link>
                        
                        <Link to="/demo" className="nav-link nav-link-premium d-flex d-md-none align-items-center">
                            <i className="fa-solid fa-wand-magic-sparkles" />
                            <span>Demo Context</span>
                        </Link>

                        <div className="ms-md-2 mt-2 mt-md-0">
                            <Link to="/demo" className="btn-premium d-none d-md-inline-flex">
                                <i className="fa-solid fa-wand-magic-sparkles" />
                                <span>Probar Demo</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
