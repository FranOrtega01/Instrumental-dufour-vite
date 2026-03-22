import React from "react";
import { notification } from "antd";
import type { ArgsProps } from "antd/es/notification";

export const TYPE = {
    SUCCESS: "success",
    ERROR: "error",
    INFO: "info",
    WARNING: "warning",
} as const;

type NotificationKind = (typeof TYPE)[keyof typeof TYPE];

export function openNotificationWithIcon(
    type: NotificationKind,
    message: React.ReactNode,
    description?: React.ReactNode,
    subErrors?: Array<React.ReactNode>
): void {
    const hasDetails = Boolean(description) || Boolean(subErrors?.length);

    notification[type]({
        message,
        style: {
            // número => px en inline styles de React
            minHeight: hasDetails ? 0 : 70,
        },
        description: (
            <>
                {description ? (
                    <>
                        <div style={{ fontSize: 13 }}>{description}</div>
                        <br />
                    </>
                ) : null}

                {subErrors?.map((e, idx) => (
                    <React.Fragment key={`sub_error_${idx}`}>
                        <div style={{ fontSize: 16 }}>- {e}</div>
                        <br />
                    </React.Fragment>
                ))}
            </>
        ),
    } as ArgsProps);
}
