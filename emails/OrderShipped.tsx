import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Button,
} from "@react-email/components";

interface OrderShippedEmailProps {
  orderId: string;
  customerName: string;
  courierName: string;
  trackingNumber: string;
  trackingUrl?: string;
}

const OrderShippedEmail = ({
  orderId = "12345678",
  customerName = "Customer",
  courierName = "Pathao",
  trackingNumber = "PTH123456789",
  trackingUrl = "https://pathao.com/tracking",
}: OrderShippedEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Your Everywear Bangladesh Order #{orderId.slice(0, 8).toUpperCase()} has shipped!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={headerTitle}>EVERYWEAR</Heading>
            <Text style={headerSubtitle}>BANGLADESH LTD.</Text>
          </Section>

          <Section style={bodySection}>
            <Heading style={heading}>Great news, {customerName}!</Heading>
            <Text style={paragraph}>
              Your order <strong>#{orderId.slice(0, 8).toUpperCase()}</strong> has been dispatched and is on its way to you via {courierName}.
            </Text>

            <Section style={trackingBox}>
              <Text style={trackingLabel}>Tracking Number</Text>
              <Text style={trackingValue}>{trackingNumber}</Text>
              {trackingUrl && (
                <Button href={trackingUrl} style={button}>
                  Track Your Package
                </Button>
              )}
            </Section>
            
            <Text style={paragraph}>
              Please allow up to 24 hours for the tracking link to become active. If you have any questions, feel free to reply to this email.
            </Text>
          </Section>

          <Section style={footer}>
            <Text style={footerText}>
              © {new Date().getFullYear()} Everywear Bangladesh Ltd. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};

export default OrderShippedEmail;

const main = {
  backgroundColor: "#f6f9fc",
  fontFamily: 'Inter, "Helvetica Neue", Helvetica, Arial, sans-serif',
};
const container = {
  margin: "0 auto",
  padding: "20px 0 48px",
  maxWidth: "600px",
  backgroundColor: "#ffffff",
};
const header = {
  backgroundColor: "#111111",
  padding: "32px 0",
  textAlign: "center" as const,
};
const headerTitle = {
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "500",
  letterSpacing: "4px",
  margin: "0",
};
const headerSubtitle = {
  color: "#aaaaaa",
  fontSize: "12px",
  letterSpacing: "2px",
  marginTop: "4px",
  marginBottom: "0",
};
const bodySection = {
  padding: "32px",
};
const heading = {
  fontSize: "20px",
  lineHeight: "1.3",
  fontWeight: "500",
  color: "#111111",
};
const paragraph = {
  fontSize: "15px",
  lineHeight: "1.5",
  color: "#555555",
  marginBottom: "24px",
};
const trackingBox = {
  backgroundColor: "#f9f9f9",
  border: "1px solid #eeeeee",
  borderRadius: "4px",
  padding: "24px",
  textAlign: "center" as const,
  marginBottom: "24px",
};
const trackingLabel = {
  fontSize: "12px",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
  color: "#777777",
  margin: "0 0 8px 0",
};
const trackingValue = {
  fontSize: "20px",
  fontWeight: "600",
  color: "#111111",
  margin: "0 0 24px 0",
};
const button = {
  backgroundColor: "#111111",
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: "500",
  letterSpacing: "1px",
  textTransform: "uppercase" as const,
  padding: "12px 24px",
  borderRadius: "2px",
  textDecoration: "none",
  display: "inline-block",
};
const footer = {
  backgroundColor: "#111111",
  padding: "24px",
  textAlign: "center" as const,
};
const footerText = {
  fontSize: "12px",
  color: "#888888",
  margin: "0",
};
