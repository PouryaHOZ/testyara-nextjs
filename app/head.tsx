// app/head.tsx
export default function Head() {
    return (
      <>
        {/* Google Analytics Script */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-EMMT6HYH83"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EMMT6HYH83');
            `,
          }}
        ></script>
      </>
    );
  }
  