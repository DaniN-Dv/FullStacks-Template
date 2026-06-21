import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

const ScrollToTop = ({ location, children }) => {
    const prevLocation = useRef(location);

    useEffect(() => {
        if (prevLocation.current !== location) {
            window.scrollTo(0, 0);
            prevLocation.current = location;
        }
    }, [location]);

    return children;
};

ScrollToTop.propTypes = {
    location: PropTypes.string,
    children: PropTypes.any,
};

export default ScrollToTop;
