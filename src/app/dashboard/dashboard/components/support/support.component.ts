import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FAQ {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.css']
})
export class SupportComponent {
  faqs: FAQ[] = [
    {
      question: 'How do I register as a seller?',
      answer: 'To register as a seller, click on the "Register" button in the top navigation, fill out the required business information including your tax ID and business license, then submit for verification. Our team will review your application within 24-48 hours.',
      isOpen: false
    },
    {
      question: 'Why is my invoice not generating?',
      answer: 'Invoice generation issues are usually caused by missing required fields such as customer information, item details, or tax settings. Please ensure all mandatory fields are filled correctly. If the problem persists, try clearing your browser cache or contact support.',
      isOpen: false
    },
    {
      question: 'What should I do if I face an error?',
      answer: 'First, try refreshing the page and clearing your browser cache. If the error persists, take a screenshot of the error message and contact our support team via email or phone. Include details about what you were trying to do when the error occurred.',
      isOpen: false
    },
    {
      question: 'How can I reset my password?',
      answer: 'Click on the "Forgot Password" link on the login page. Enter your registered email address, and we will send you a password reset link. Follow the instructions in the email to create a new password.',
      isOpen: false
    },
    {
      question: 'Can I edit an invoice after it has been sent?',
      answer: 'Once an invoice is sent, it cannot be directly edited to maintain financial record integrity. However, you can create a credit note to reverse the invoice and then create a new corrected invoice.',
      isOpen: false
    },
    {
      question: 'How do I download invoices in PDF format?',
      answer: 'Navigate to your invoice list, select the invoice you want to download, and click the "Download PDF" button. The PDF will be generated and downloaded to your device automatically.',
      isOpen: false
    }
  ];

  toggleFaq(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }

  selectCard(cardIndex: number): void {
    console.log(`Help card ${cardIndex} selected`);
  }
}
