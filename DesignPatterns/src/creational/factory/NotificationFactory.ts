import { Notification } from './Notification';
import { EmailNotification } from './EmailNotification';
import { SMSNotification } from './SMSNotification';

export class NotificationFactory {
  static create(type: 'email' | 'sms'): Notification {
    switch (type) {
      case 'email':
        return new EmailNotification();
      case 'sms':
        return new SMSNotification();
      default:
        throw new Error('Unknown notification type');
    }
  }
}
