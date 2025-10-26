// components/common/Loader.jsx
import React, { useEffect } from 'react';

/**
 * Main Loader component for full-page or specific section loading.
 * Uses DaisyUI's loading-spinner.
 * @param {object} props
 * @param {number} [props.time=1] - Duration in seconds before calling setLoading(false). Only active if setLoading is provided.
 * @param {function} [props.setLoading] - Callback to set loading state to false after 'time'.
 * @param {'xs'|'sm'|'md'|'lg'} [props.loaderSize='lg'] - DaisyUI size for the spinner.
 * @param {string} [props.loaderColor='primary'] - DaisyUI color utility (e.g., 'primary', 'secondary', 'base-content').
 * @param {string} [props.wrapperClassName=''] - Additional Tailwind classes for the wrapper div.
 */
function Loader({ 
    time = 1, 
    setLoading, 
    loaderSize = "w-30",
    loaderColor = 'primary', 
    wrapperClassName = ''
}) {
    useEffect(() => {
        const timer = setTimeout(() => {
                if(setLoading)setLoading(false);
            }, 1000 * time);

        return () => clearTimeout(timer);
    }, [time, setLoading]);

    return (
        <LoaderContent 
            size={loaderSize} 
            color={loaderColor} 
            wrapperClassName={wrapperClassName} 
        />
    );
}

/**
 * Renders the DaisyUI loading-spinner with theme-aware colors and sizes.
 * @param {object} props
 * @param {'xs'|'sm'|'md'|'lg'} [props.size='lg'] - DaisyUI size for the spinner.
 * @param {string} [props.color='primary'] - DaisyUI color utility.
 * @param {string} [props.wrapperClassName=''] - Additional Tailwind classes for the wrapper div.
 */
function LoaderContent({ size = 'lg', color = 'primary', wrapperClassName = '' }) {
    return (
        // flex justify-center items-center for centering the spinner within its container
        // my-10 provides default vertical margin for standalone use
        <div className={`flex justify-center items-center my-10 ${wrapperClassName}`}>
            <span
                // DaisyUI classes: `loading` (base), `loading-spinner` (style), `loading-${size}` (size)
                // `text-${color}` applies the theme color (e.g., text-primary for pastel primary color)
                className={`loading loading-spinner ${size} text-${color}`}
                role="status"
                aria-label="Loading content"
            >
                {/* DaisyUI loader content is self-contained */}
            </span>
        </div>
    );
}

export default Loader;