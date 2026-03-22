import React from "react";
import { Form, Col, Input, InputNumber, DatePicker, Select } from "antd";
import type { ColProps } from "antd";
import type { InputProps, TextAreaProps } from "antd/es/input";
import type { InputNumberProps } from "antd/es/input-number";
import type { DatePickerProps, RangePickerProps } from "antd/es/date-picker";
import type { SelectProps } from "antd/es/select";
import type { NamePath, Rule } from "rc-field-form/lib/interface";

import { FloatingLabel } from "../../FloatingLabel/FloatingLabel";
import {
    toKebab,
    defaultNumberFormatter,
    defaultNumberParser,
} from "../../utils";

// helpers
const getByNamePath = (obj: any, namePath?: NamePath) => {
    if (!obj || namePath == null) return undefined;
    if (Array.isArray(namePath)) {
        return namePath.reduce(
            (acc, key) => (acc == null ? acc : acc[key as any]),
            obj
        );
    }
    return obj?.[namePath as any];
};

// ===== Props base (wrapper) =====
interface CustomInputBaseProps {
    name: string;
    hint: string;
    formName?: NamePath;
    form?: any;
    formValues?: any;
    span?: ColProps["span"];

    floating?: boolean;

    placeholder?: string;

    rules?: Rule[];
    required?: boolean;
    initialValue?: any;

    prefixCharPx?: number;
    iconBeforePx?: number;
    extraLeftPx?: number;
    prefixGapNoAddonPx?: number;
    hintPlacement?: "left" | "right" | "top" | "bottom";

    useFormItem?: boolean;
    value?: any;
    setValue?: (v: any) => void;

    style?: React.CSSProperties;
}

// ===== Variantes planas =====
type VariantInput = CustomInputBaseProps & {
    inputType: "input";
} & Omit<InputProps, "value" | "defaultValue">;

type VariantTextArea = CustomInputBaseProps & {
    inputType: "textarea";
} & Omit<TextAreaProps, "value" | "defaultValue">;

type VariantNumber = CustomInputBaseProps & {
    inputType: "number";
} & Omit<InputNumberProps, "value" | "defaultValue" | "formatter" | "parser">;

type VariantCurrency = CustomInputBaseProps & {
    inputType: "currency";
} & Omit<InputNumberProps, "value" | "defaultValue">;

type VariantDate = CustomInputBaseProps & {
    inputType: "date";
} & Omit<DatePickerProps, "value" | "defaultValue">;

type VariantDateRange = CustomInputBaseProps & {
    inputType: "dateRange";
} & Omit<RangePickerProps, "value" | "defaultValue">;

type VariantSelect = CustomInputBaseProps & {
    inputType: "select";
} & Omit<SelectProps, "value" | "defaultValue">;

export type CustomInputProps =
    | VariantInput
    | VariantTextArea
    | VariantNumber
    | VariantCurrency
    | VariantDate
    | VariantDateRange
    | VariantSelect;

// ===== Componente =====
export const CustomInput: React.FC<CustomInputProps> = (props) => {
    const {
        name,
        hint,
        formName,
        form,
        formValues,
        span,
        floating = true,

        placeholder = "",

        rules = [],
        required = true,
        initialValue,

        prefixCharPx = 8,
        iconBeforePx,
        extraLeftPx = 0,
        prefixGapNoAddonPx = 8,
        hintPlacement = "left",

        useFormItem = true,
        value,
        setValue,

        style,

        inputType,
        ...controlProps
    } = props;

    // Validaciones
    if (typeof name !== "string" || name.trim() === "") {
        throw new Error(
            "CustomInput: el prop 'name' es obligatorio y debe ser un string no vacío."
        );
    }

    if (typeof inputType !== "string" || inputType.trim() === "") {
        throw new Error(
            "CustomInput: el prop 'inputType' es obligatorio y debe ser un string no vacío."
        );
    }

    const namePath: NamePath = formName ?? name;

    const watchedValue = (Form as any).useWatch?.(namePath, form);
    const currentValueFromForm =
        formValues !== undefined
            ? getByNamePath(formValues, namePath)
            : watchedValue;

    const kebab = toKebab(name);

    const requiredRuleBase: Rule = {
        required: true,
        message: "Required field",
    };
    const finalRules = required ? [...rules, requiredRuleBase] : rules;

    const controlStyle = { width: "100%", ...(style || {}) };

    const withFormItem = (node: React.ReactNode) => (
        <Form.Item
            name={namePath}
            initialValue={initialValue}
            rules={finalRules}
        >
            {node}
        </Form.Item>
    );

    // Standalone: combina onChange del usuario + setValue
    const buildStandalone = {
        input: (nodeProps: InputProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <Input
                    {...nodeProps}
                    value={value}
                    onChange={(e) => {
                        userOnChange?.(e);
                        setValue?.(e?.target?.value);
                    }}
                    style={controlStyle}
                />
            );
        },
        textarea: (nodeProps: TextAreaProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <Input.TextArea
                    {...nodeProps}
                    value={value}
                    onChange={(e) => {
                        userOnChange?.(e);
                        setValue?.(e?.target?.value);
                    }}
                    style={controlStyle}
                />
            );
        },
        number: (nodeProps: InputNumberProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <InputNumber
                    {...nodeProps}
                    value={value}
                    onChange={(v) => {
                        userOnChange?.(v as any);
                        setValue?.(v);
                    }}
                    style={controlStyle}
                />
            );
        },
        currency: (nodeProps: InputNumberProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <InputNumber
                    {...nodeProps}
                    value={value}
                    onChange={(v) => {
                        userOnChange?.(v as any);
                        setValue?.(v);
                    }}
                    style={controlStyle}
                />
            );
        },
        date: (nodeProps: DatePickerProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <DatePicker
                    {...nodeProps}
                    value={value}
                    onChange={(d, s) => {
                        userOnChange?.(d as any, s as any);
                        setValue?.(d);
                    }}
                    style={controlStyle}
                />
            );
        },
        dateRange: (nodeProps: RangePickerProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <DatePicker.RangePicker
                    {...nodeProps}
                    value={value}
                    onChange={(d, s) => {
                        userOnChange?.(d as any, s as any);
                        setValue?.(d);
                    }}
                    style={controlStyle}
                />
            );
        },
        select: (nodeProps: SelectProps) => {
            const userOnChange = nodeProps.onChange;
            return (
                <Select
                    {...nodeProps}
                    value={value}
                    onChange={(v, opt) => {
                        userOnChange?.(v as any, opt as any);
                        setValue?.(v);
                    }}
                    style={controlStyle}
                />
            );
        },
    } as const;

    const isAffixable =
        inputType === "input" ||
        inputType === "textarea" ||
        inputType === "number" ||
        inputType === "currency";

    const addonBefore = isAffixable
        ? (controlProps as any).addonBefore
        : undefined;
    const prefix = isAffixable ? (controlProps as any).prefix : undefined;

    const hasPrefix = isAffixable && !!prefix;
    const hasIconBefore = isAffixable && !!addonBefore;

    const ADDON_CHAR_PX = 8;
    const ADDON_NODE_PX = 18;
    const ADDON_SIDE_PADDING = 14;

    const computedAddonBeforePx = hasIconBefore
        ? typeof addonBefore === "string"
            ? addonBefore.length * ADDON_CHAR_PX + ADDON_SIDE_PADDING * 2
            : ADDON_NODE_PX
        : 0;

    const computedExtraGap =
        isAffixable && hasPrefix && !hasIconBefore ? prefixGapNoAddonPx : 0;

    const effectiveIconBeforePx = iconBeforePx ?? computedAddonBeforePx;
    const prefixChars =
        hasPrefix && typeof prefix === "string" ? prefix.length : 0;

    let control: React.ReactNode = null;

    switch (inputType) {
        case "input": {
            const p = controlProps as InputProps;
            const nodeProps: InputProps = {
                allowClear: p.allowClear ?? true,
                placeholder: p.placeholder ?? placeholder,
                ...p,
            };
            control = useFormItem
                ? withFormItem(<Input {...nodeProps} style={controlStyle} />)
                : buildStandalone.input(nodeProps);
            break;
        }

        case "textarea": {
            const p = controlProps as TextAreaProps;
            const nodeProps: TextAreaProps = {
                allowClear: (p as any).allowClear ?? true,
                placeholder: (p as any).placeholder ?? placeholder,
                ...p,
            };
            control = useFormItem
                ? withFormItem(
                      <Input.TextArea {...nodeProps} style={controlStyle} />
                  )
                : buildStandalone.textarea(nodeProps);
            break;
        }

        case "number": {
            const p = controlProps as InputNumberProps;
            // runtime safety: remove formatter/parser
            const { formatter, parser, ...rest } = p as any;
            const nodeProps: InputNumberProps = {
                placeholder: (rest as any).placeholder ?? placeholder,
                ...rest,
            };
            control = useFormItem
                ? withFormItem(
                      <InputNumber {...nodeProps} style={controlStyle} />
                  )
                : buildStandalone.number(nodeProps);
            break;
        }

        case "currency": {
            const p = controlProps as InputNumberProps;
            const nodeProps: InputNumberProps = {
                placeholder: (p as any).placeholder ?? placeholder,
                ...p,
                formatter: p.formatter ?? defaultNumberFormatter,
                parser: p.parser ?? defaultNumberParser,
            };
            control = useFormItem
                ? withFormItem(
                      <InputNumber {...nodeProps} style={controlStyle} />
                  )
                : buildStandalone.currency(nodeProps);
            break;
        }

        case "date": {
            const p = controlProps as DatePickerProps;

            const baseFormat: DatePickerProps["format"] = {
                format: "DD/MM/YYYY",
                type: "mask",
            } as any;

            const nodeProps: DatePickerProps = {
                allowClear: p.allowClear ?? true,
                placeholder: p.placeholder ?? placeholder,
                ...p,
                format: p.format ?? baseFormat,
            };

            control = useFormItem
                ? withFormItem(
                      <DatePicker {...nodeProps} style={controlStyle} />
                  )
                : buildStandalone.date(nodeProps);
            break;
        }

        case "dateRange": {
            const p = controlProps as RangePickerProps;

            const baseFormat: RangePickerProps["format"] = {
                format: "DD/MM/YYYY",
                type: "mask",
            } as any;

            const nodeProps: RangePickerProps = {
                allowClear: (p as any).allowClear ?? true,
                placeholder: (p as any).placeholder ?? [
                    placeholder,
                    placeholder,
                ],
                ...p,
                format: (p as any).format ?? baseFormat,
            };

            control = useFormItem
                ? withFormItem(
                      <DatePicker.RangePicker
                          {...nodeProps}
                          style={controlStyle}
                      />
                  )
                : buildStandalone.dateRange(nodeProps);
            break;
        }

        case "select": {
            const p = controlProps as SelectProps;

            const nodeProps: SelectProps = {
                allowClear: p.allowClear ?? true,
                placeholder: (p as any).placeholder ?? placeholder,
                showSearch: p.showSearch ?? true,
                optionFilterProp: p.optionFilterProp ?? "label",
                ...p,
            };

            control = useFormItem
                ? withFormItem(<Select {...nodeProps} style={controlStyle} />)
                : buildStandalone.select(nodeProps);
            break;
        }

        default:
            control = null;
    }

    const body = floating ? (
        <FloatingLabel
            label={name}
            hint={hint}
            value={useFormItem ? currentValueFromForm : value}
            placement={hintPlacement}
            hasPrefix={isAffixable ? hasPrefix : false}
            hasIconBefore={isAffixable ? hasIconBefore : false}
            prefixChars={isAffixable ? prefixChars : 0}
            prefixCharPx={isAffixable ? prefixCharPx : 0}
            iconBeforePx={isAffixable ? effectiveIconBeforePx : 0}
            extraLeftPx={isAffixable ? extraLeftPx + computedExtraGap : 0}
        >
            {control}
        </FloatingLabel>
    ) : (
        control
    );

    return span ? <Col span={span}>{body}</Col> : <>{body}</>;
};
