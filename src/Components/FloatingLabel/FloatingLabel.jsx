import React, { useState, useEffect, useRef } from "react";
import { Tooltip } from "antd";
import { Inner, Label } from "./styles";

const BASE_LEFT = 7;

export const FloatingLabel = ({
    label,
    value,
    children,
    hint,
    hasPrefix,
    hasIconBefore,
    prefixChars = 0,
    prefixCharPx = 8,
    iconBeforePx = 0,
    extraLeftPx = 0,
    placement = "left",
    ...restProps
}) => {
    const ref = useRef < HTMLDivElement > null;
    const [onFocus, setOnFocus] = useState(false);

    useEffect(() => {
        const onBodyClick = (event) => {
            if (
                ref.current &&
                event.target instanceof Node &&
                ref.current.contains(event.target)
            ) {
                return;
            }
            setOnFocus(false);
        };
        document.body.addEventListener("click", onBodyClick, { capture: true });
        return () => {
            document.body.removeEventListener("click", onBodyClick, {
                capture: true,
            });
        };
    }, []);

    const prefixOffset = hasPrefix ? prefixChars * prefixCharPx : 0;
    const addonOffset = hasIconBefore ? iconBeforePx : 0;

    const leftResting = BASE_LEFT + prefixOffset + addonOffset + extraLeftPx;
    const leftFocused = BASE_LEFT + addonOffset + extraLeftPx;

    // Flota si hay valor (incluye 0) o está enfocado
    const hasFocus = Boolean(value || value === 0 || onFocus);

    return (
        <Inner
            ref={ref}
            onFocus={() => setOnFocus(true)}
            onBlur={() => setOnFocus(false)}
            {...restProps}
        >
            <Tooltip title={hint} placement={placement}>
                {children}
                <Label
                    $leftResting={leftResting}
                    $leftFocused={leftFocused}
                    $hasFocus={hasFocus}
                >
                    {label}
                </Label>
            </Tooltip>
        </Inner>
    );
};
