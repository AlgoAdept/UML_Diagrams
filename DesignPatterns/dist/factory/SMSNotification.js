"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SMSNotification = void 0;
class SMSNotification {
    send(recipient, message) {
        return `SMS sent to ${recipient}: ${message}`;
    }
}
exports.SMSNotification = SMSNotification;
