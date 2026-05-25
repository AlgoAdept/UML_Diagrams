"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailNotification = void 0;
class EmailNotification {
    send(recipient, message) {
        return `Email sent to ${recipient}: ${message}`;
    }
}
exports.EmailNotification = EmailNotification;
