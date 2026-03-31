import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Section,
  Text,
  Button,
  Row,
  Column,
} from "@react-email/components";

interface CartItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
}

interface AbandonedCartEmailProps {
  customerName: string;
  items: CartItem[];
  checkoutUrl: string;
}

const AbandonedCartEmail = ({
  customerName = "there",
  items = [],
  checkoutUrl = "https://everywear.com.bd/checkout",
}: AbandonedCartEmailProps) => {
  // Show max 3 items
  const displayItems = items.slice(0, 3);
  const remainingCount = items.length - 3;

  return (
    <Html>
      <Head />
      <Preview>Your Everywear Bangladesh cart is waiting</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={headerTitle}>EVERYWEAR</Heading>
            <Text style={headerSubtitle}>BANGLADESH LTD.</Text>
          </Section>

          <Section style={bodySection}>
            <Heading style={heading}>Hi {customerName},</Heading>
            <Text style={paragraph}>
              We noticed you left some great luxury pieces in your cart. 
              The most sought-after items sell out quickly, so we saved them for you.
            </Text>

            <Section style={itemsGrid}>
              {displayItems.map((item, index) => (
                <Row key={index} style={itemRow}>
                  <Column style={{ width: "80px" }}>
                    <Img src={item.image} width="70" height="70" style={itemImage} alt={item.name} />
                  </Column>
                  <Column>
                    <Text style={itemName}>{item.name}</Text>
                    <Text style={itemVariant}>{item.size} / {item.color}</Text>
                    <Text style={itemPrice}>৳{item.price.toLocaleString()}</Text>
                  </Column>
                </Row>
              ))}
              {remainingCount > 0 && (
                <Text style={remainingText}>+ {remainingCount} more item{remainingCount > 1 ? 's' : ''} waiting</Text>
              )}
            </Section>

            <Section style={{ textAlign: "center", marginTop: "32px" }}>
              <Button href={checkoutUrl} style={button}>
                Complete Your Purchase
              </Button>
            </Section>
            
            <Text style={{ ...paragraph, marginTop: "32px", fontSize: "12px", color: "#888" }}>
              If you had any issues during checkout, please let us know by replying to this email. We're here to help.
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

export default AbandonedCartEmail;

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
const itemsGrid = {
  backgroundColor: "#f9f9f9",
  padding: "20px",
  borderRadius: "4px",
};
const itemRow = {
  marginBottom: "16px",
};
const itemImage = {
  borderRadius: "4px",
  objectFit: "cover" as const,
};
const itemName = {
  fontSize: "14px",
  fontWeight: "500",
  color: "#111111",
  margin: "0 0 4px 0",
};
const itemVariant = {
  fontSize: "12px",
  color: "#777777",
  margin: "0 0 4px 0",
};
const itemPrice = {
  fontSize: "14px",
  color: "#111111",
  margin: "0",
};
const remainingText = {
  fontSize: "12px",
  color: "#555",
  fontStyle: "italic",
  margin: "8px 0 0 0",
  textAlign: "center" as const,
};
const button = {
  backgroundColor: "#c5a059", // Gold
  color: "#ffffff",
  fontSize: "14px",
  fontWeight: "600",
  letterSpacing: "1px",
  textTransform: "uppercase" as const,
  padding: "16px 32px",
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
