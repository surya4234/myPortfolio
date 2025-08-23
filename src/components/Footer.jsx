export default function Footer() {
  return (
    <footer className="py-6 text-center bg-muted mt-20">
      <p className="text-muted-foreground">
        © {new Date().getFullYear()} Surya Charan. All rights reserved.
      </p>
    </footer>
  );
}
