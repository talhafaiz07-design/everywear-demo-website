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
  Hr,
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

interface ShippingAddress {
  full_name: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postal_code: string;
}

interface OrderConfirmationEmailProps {
  orderId: string;
  customerName: string;
  items: CartItem[];
  total: number;
  address: ShippingAddress;
}

const OrderConfirmationEmail = ({
  orderId = "12345678",
  customerName = "Customer",
  items = [],
  total = 0,
  address = {
    full_name: "Customer Name",
    phone: "01700000000",
    street: "123 Street",
    city: "City",
    district: "District",
    postal_code: "1234"
  },
}: OrderConfirmationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Your Everywear Bangladesh Order #{orderId.slice(0, 8).toUpperCase()} is confirmed</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={headerTitle}>EVERYWEAR</Heading>
            <Text style={headerSubtitle}>BANGLADESH LTD.</Text>
          </Section>

          <Section style={bodySection}>
            <Heading style={heading}>Thank you for your order, {customerName}.</Heading>
            <Text style={paragraph}>
              We've received your order and are getting it ready. Your order reference is <strong>#{orderId.slice(0, 8).toUpperCase()}</strong>.
            </Text>

            <Hr style={hr} />

            <Section style={itemsSection}>
              <Heading as="h3" style={sectionTitle}>Order Details</Heading>
              {items.map((item, index) => (
                <Row key={index} style={itemRow}>
                  <Column style={{ width: "60px" }}>
                    <Img src={item.image} width="50" height="50" style={itemImage} alt={item.name} />
                  </Column>
                  <Column style={itemDetails}>
                    <Text style={itemName}>{item.name}</Text>
                    <Text style={itemVariant}>{item.size} / {item.color}</Text>
                  </Column>
                  <Column align="right" style={itemPrice}>
                    <Text style={{ margin: 0 }}>{item.quantity} x ৳{item.price.toLocaleString()}</Text>
                  </Column>
                </Row>
              ))}
            </Section>

            <Hr style={hr} />

            <Section>
              <Row>
                <Column align="right">
                  <Text style={totalText}>Total: ৳{total.toLocaleString()}</Text>
                </Column>
              </Row>
            </Section>

            <Section style={addressSection}>
              <Heading as="h3" style={sectionTitle}>Delivery Details</Heading>
              <Text style={addressText}>{address.full_name}</Text>
              <Text style={addressText}>{address.street}</Text>
              <Text style={addressText}>{address.city}, {address.district} {address.postal_code}</Text>
              <Text style={addressText}>Phone: {address.phone}</Text>
            </Section>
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

export default OrderConfirmationEmail;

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
  lineHeight: "1.4",
  color: "#555555",
};
const hr = {
  borderColor: "#eeeeee",
  margin: "24px 0",
};
const itemsSection = {
  paddingBottom: "16px",
};
const sectionTitle = {
  fontSize: "14px",
  fontWeight: "600",
  textTransform: "uppercase" as const,
  letterSpacing: "1px",
  color: "#111111",
  marginBottom: "16px",
};
const itemRow = {
  marginBottom: "16px",
};
const itemImage = {
  borderRadius: "4px",
  objectFit: "cover" as const,
};
const itemDetails = {
  paddingLeft: "16px",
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
  margin: "0",
};
const itemPrice = {
  fontSize: "14px",
  color: "#111111",
  margin: "0",
  whiteSpace: "nowrap" as const,
};
const totalText = {
  fontSize: "18px",
  fontWeight: "600",
  color: "#111111",
  margin: "0",
};
const addressSection = {
  backgroundColor: "#f9f9f9",
  padding: "24px",
  borderRadius: "4px",
  marginTop: "24px",
};
const addressText = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#555555",
  margin: "0 0 4px 0",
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
