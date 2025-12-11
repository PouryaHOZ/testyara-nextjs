'use client'
import React, { useState, useEffect, useRef, useCallback } from 'react';
// import Image from "next/image"; // Re-import Image for the img tag replacement
import NextImage from 'next/image'; // Use NextImage to avoid conflict with Image in tutorial steps
import { InformationCircleIcon } from "@heroicons/react/24/outline"; // Only InformationCircleIcon is used

interface TutorialStep {
  text: string;
  highlightSelector?: string;
  characterPose?: 'default' | 'pointing-right' | 'pointing-left' | 'focusing' | 'encouraging' | 'happy';
    action?: { type: 'input'; selector: string; value: string } | { type: 'click'; selector: string } | { type: 'callFunction'; _name: string; _value: string | boolean | number | (string | number)[] | { index: number; time: number }; };
}

interface TutorialProps {
  steps: TutorialStep[];
  onComplete: () => void;
  onSkip: () => void;
  onAction?: (name: string, value: string | boolean | number | (string | number)[] | { index: number; time: number }) => void;
}

/*
 * Character: Pouya
 * Personality: An energetic and enthusiastic teenager who loves to help.
 *              Always eager to guide users through the application with a friendly and positive attitude.
 */

export const Tutorial: React.FC<TutorialProps> = ({ steps, onComplete, onSkip, onAction }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const tutorialRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const [highlightedElement, setHighlightedElement] = useState<HTMLElement | null>(null);
  const [originalStyles, setOriginalStyles] = useState<{ zIndex: string; position: string; outline: string; outlineOffset: string } | null>(null);
  const [highlightRect, setHighlightRect] = useState<DOMRect | null>(null); // New state for highlighted element's rectangle

  const handleNext = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  }, [currentStep, steps.length, onComplete]);

  const handleSkip = useCallback(() => {
    onSkip();
  }, [onSkip]);

  // Define isMobile at the component level
  const [isMobile, setIsMobile] = useState(false);

  // Effect to set initial isMobile state and listen for resize events
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    if (typeof window !== 'undefined') {
      setIsMobile(window.innerWidth < 768);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', handleResize);
      }
    };
  }, []); // Run once on mount and clean up on unmount

  useEffect(() => {
    const step = steps[currentStep];
    let elementToHighlight: HTMLElement | null = null;

    // Cleanup previous highlighted element styles
    if (highlightedElement && originalStyles) {
      highlightedElement.style.zIndex = originalStyles.zIndex;
      highlightedElement.style.position = originalStyles.position;
      highlightedElement.style.outline = originalStyles.outline;
      highlightedElement.style.outlineOffset = originalStyles.outlineOffset;
    }

    if (step.highlightSelector) {
      elementToHighlight = document.querySelector<HTMLElement>(step.highlightSelector);
      console.log("Element to highlight:", elementToHighlight);

      if (elementToHighlight) {
        // Store original styles for cleanup
        setOriginalStyles({
          zIndex: elementToHighlight.style.zIndex,
          position: elementToHighlight.style.position,
          outline: elementToHighlight.style.outline,
          outlineOffset: elementToHighlight.style.outlineOffset,
        });

        // Apply new styles to bring element to front
        elementToHighlight.style.zIndex = '1000';
        elementToHighlight.style.position = 'relative'; // z-index requires position
        elementToHighlight.style.outline = '5px solid #10B981'; // Use a prominent green outline
        elementToHighlight.style.outlineOffset = '5px'; // Add some offset to the outline
        
        setHighlightedElement(elementToHighlight);

        const rect = elementToHighlight.getBoundingClientRect();
        setHighlightRect(rect); // Store the rect

        // Execute action if defined for this step
        if (step.action) {
          if (step.action.type === 'input') {
            if (onAction) {
            const inputElement = document.querySelector<HTMLInputElement>(step.action.selector);
            if (inputElement) {
                    if (step.action.selector.includes('شماره اولین سوال')) {
                        onAction('firstQ', Number(step.action.value));
                        onAction('QNow', Number(step.action.value));
                    } else if (step.action.selector.includes('کلید')) {
                        onAction('keys', step.action.value);
                    }
                }
            }
          } else if (step.action.type === 'click') {
            const buttonElement = document.querySelector<HTMLElement>(step.action.selector);
            if (buttonElement) {
              // Create and dispatch a MouseEvent to ensure React event listeners are triggered
              const clickEvent = new MouseEvent('click', {
                view: window,
                bubbles: true,
                cancelable: true,
              });
              buttonElement.dispatchEvent(clickEvent);
            }
          } else if (step.action.type === 'callFunction') {
            if (onAction) {
              onAction(step.action._name, step.action._value);
            }
          }
        }

        if (tutorialRef.current) {
          let newTop = 0;
          let newLeft = 0;

          if (isMobile) {
            const bubbleHeight = 200; // Approximate mobile bubble height, assuming fixed height for mobile bubble
            newTop = window.innerHeight - bubbleHeight - 20; // 20px from bottom
            newLeft = (window.innerWidth - (window.innerWidth * 0.9)) / 2; // Center horizontally with 90% width
            setPosition({ top: newTop, left: newLeft });
          } else {
            // Get actual dimensions of the tutorial bubble
            const actualTutorialWidth = tutorialRef.current.offsetWidth;
            const actualTutorialHeight = tutorialRef.current.offsetHeight;

            // --- Desktop Positioning Logic ---
            let foundPosition = false;
            const offset = 60; // Increased offset to 60px

            // Option 1: Try placing to the right, vertically centered
            const tempTopRight = rect.top + (rect.height / 2) - (actualTutorialHeight / 2);
            const tempLeftRight = rect.right + offset;

            if (tempLeftRight >= 10 && (tempLeftRight + actualTutorialWidth <= window.innerWidth - 10) &&
                tempTopRight >= 10 && (tempTopRight + actualTutorialHeight <= window.innerHeight - 10)) {
              newTop = tempTopRight;
              newLeft = tempLeftRight;
              foundPosition = true;
            }

            // Option 2: Try placing to the left, vertically centered
            if (!foundPosition) {
              const tempTopLeft = rect.top + (rect.height / 2) - (actualTutorialHeight / 2);
              const tempLeftLeft = rect.left - actualTutorialWidth - offset;

              if (tempLeftLeft >= 10 && (tempLeftLeft + actualTutorialWidth <= window.innerWidth - 10) &&
                  tempTopLeft >= 10 && (tempTopLeft + actualTutorialHeight <= window.innerHeight - 10)) {
                newTop = tempTopLeft;
                newLeft = tempLeftLeft;
                foundPosition = true;
              }
            }

            // Option 3: Try placing above, horizontally centered
            if (!foundPosition) {
              const tempTopAbove = rect.top - actualTutorialHeight - offset;
              const tempLeftAbove = rect.left + (rect.width / 2) - (actualTutorialWidth / 2); // Horizontally centered

              if (tempTopAbove >= 10 && (tempTopAbove + actualTutorialHeight <= window.innerHeight - 10) &&
                  tempLeftAbove >= 10 && (tempLeftAbove + actualTutorialWidth <= window.innerWidth - 10)) {
                newTop = tempTopAbove;
                newLeft = tempLeftAbove;
                foundPosition = true;
              }
            }

            // Option 4: Try placing below, horizontally centered
            if (!foundPosition) {
              const tempTopBelow = rect.bottom + offset;
              const tempLeftBelow = rect.left + (rect.width / 2) - (actualTutorialWidth / 2); // Horizontally centered

              if (tempTopBelow >= 10 && (tempTopBelow + actualTutorialHeight <= window.innerHeight - 10) &&
                  tempLeftBelow >= 10 && (tempLeftBelow + actualTutorialWidth <= window.innerWidth - 10)) {
                newTop = tempTopBelow;
                newLeft = tempLeftBelow;
                foundPosition = true;
              }
            }

            // Fallback: Default to a centered position if nothing fits perfectly
            if (!foundPosition) {
              newTop = window.innerHeight / 2 - (actualTutorialHeight / 2);
              newLeft = window.innerWidth / 2 - (actualTutorialWidth / 2);

              // Final clamping to ensure it's always within viewport, even if overlapping
              newTop = Math.max(10, Math.min(newTop, window.innerHeight - actualTutorialHeight - 10));
              newLeft = Math.max(10, Math.min(newLeft, window.innerWidth - actualTutorialWidth - 10));
          }

          setPosition({ top: newTop, left: newLeft });
          }
        } else {
          // Fallback if tutorialRef.current is null (shouldn't happen if elementToHighlight is found and rendered)
          // Default to a centered position
          setPosition({ top: window.innerHeight / 2 - 100, left: window.innerWidth / 2 - 200 });
        }
      } else {
        // Fallback for when elementToHighlight is not found
        setHighlightedElement(null);
        setOriginalStyles(null);
        setPosition({ top: window.innerHeight / 2 - 100, left: window.innerWidth / 2 - 200 });
      }
    } else {
      // Fallback for no highlightSelector
      setHighlightedElement(null);
      setOriginalStyles(null);
      setPosition({ top: window.innerHeight / 2 - 100, left: window.innerWidth / 2 - 200 });
    }

    return () => {
      // Cleanup on unmount or step change
      if (elementToHighlight && originalStyles) {
        elementToHighlight.style.zIndex = originalStyles.zIndex;
        elementToHighlight.style.position = originalStyles.position;
        elementToHighlight.style.outline = originalStyles.outline;
        elementToHighlight.style.outlineOffset = originalStyles.outlineOffset;
      }
    };
  }, [currentStep, steps, isMobile, highlightedElement, onAction, originalStyles]); // Added dependencies

  const characterImageSrc = () => {
    const baseDir = '/img/pouya/';
    switch (steps[currentStep].characterPose) {
      case 'pointing-right':
        return `${baseDir}point-right.webp`;
      case 'pointing-left':
        return `${baseDir}point-right.webp`; // Use point-right.webp and flip it
      case 'focusing':
        return `${baseDir}thinking-pos.webp`;
      case 'happy':
        return `${baseDir}encourage.webp`;
      case 'default':
      default:
        return `${baseDir}normal.webp`;
    }
  };

  // CSS for floating animation
  const floatAnimation = `
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
      100% { transform: translateY(0px); }
    }
  `;

  const isPointingLeft = steps[currentStep].characterPose === 'pointing-left';

  return (
    <div className="fixed inset-0 z-999999"> {/* Main container for the whole tutorial, no background here */}
      <style>{floatAnimation}</style>
      
      {highlightRect && (
        <>
          {/* Calculate adjusted dimensions for the overlay hole */}
          {/* Outline is 5px, outlineOffset is 5px, so total 10px expansion on each side */}
          {/* Define outlinePadding for clarity */}
          {(() => {
            const outlinePadding = 20; // Adjusted to 20px for better calibration
            // const horizontalShift = 5; // Removed horizontalShift as per user's feedback
            // const offsetCorrection = 5; // Removed offsetCorrection as per user's feedback
            return (
              <>
                {/* Top overlay */}
                <div
                  className="absolute top-0 left-0 right-0"
                  style={{
                    height: Math.max(0, highlightRect.top - outlinePadding),
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    zIndex: 998,
                  }}
                />
                {/* Bottom overlay */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{
                    top: highlightRect.bottom + outlinePadding,
                    height: Math.max(0, window.innerHeight - (highlightRect.bottom + outlinePadding)),
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    zIndex: 998,
                  }}
                />
                {/* Left overlay */}
                <div
                  className="absolute top-0 left-0 bottom-0"
                  style={{
                    width: Math.max(0, highlightRect.left - outlinePadding), // Revert to original width calculation
                    top: highlightRect.top - outlinePadding,
                    height: highlightRect.height + (2 * outlinePadding),
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    zIndex: 998,
                  }}
                />
                {/* Right overlay */}
                <div
                  className="absolute top-0 right-0 bottom-0"
                  style={{
                    left: Math.max(0, highlightRect.right + outlinePadding), // Revert to original left calculation
                    // width: Math.max(0, window.innerWidth - ((highlightRect.right + outlinePadding) + offsetCorrection)), // Let browser calculate width based on left/right
                    top: highlightRect.top - outlinePadding,
                    height: highlightRect.height + (2 * outlinePadding),
                    backgroundColor: 'rgba(0, 0, 0, 0.6)',
                    zIndex: 998,
                  }}
                />
              </>
            );
          })()}
        </>
      )}

      {/* Pouya character, floating and positioned near the bubble */}
      <div
        className="absolute w-28"
        style={{
          height: 'calc(16 / 9 * 7rem)', // 9:16 aspect ratio based on w-28 (7rem)
          top: position.top - 100, // Position Pouya above the bubble
          left: position.left - (isPointingLeft ? 10 : 50), // Adjust left based on pointing direction
          zIndex: 100000, // Increased z-index
          animation: 'float 3s ease-in-out infinite',
          // transform: isPointingLeft ? 'scaleX(-1)' : 'scaleX(1)', // Removed transform from parent div
        }}
      >
        <NextImage
          src={characterImageSrc()}
          alt="پویا، شخصیت راهنما"
          width={112} // w-28 is 112px
          height={199} // approx 16/9 * 112
          className="w-full h-full object-contain"
          style={{
            transform: isPointingLeft ? 'scaleX(-1)' : 'scaleX(1)', // Apply transform directly to image
          }}
        />
      </div>
      

      {/* The tutorial bubble */}
      <div
        ref={tutorialRef}
        className="absolute bg-white p-6 rounded-lg shadow-xl text-center"
        style={{
          top: position.top,
          left: position.left,
          zIndex: 99999, // Increased z-index
          transform: 'none',
          width: isMobile ? '90%' : '300px', // Responsive width
        }}
      >
        {/* Speech bubble pointer - a simple triangle */}
        <div
          className="absolute w-0 h-0 border-l-10 border-l-transparent border-r-10 border-r-transparent border-b-10 border-b-white"
          style={{
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '-1px',
            filter: 'drop-shadow(0 -2px 1px rgba(0,0,0,0.1))' // Add shadow to the pointer
          }}
        />
        <p className="text-lg mb-4">{steps[currentStep].text}</p>
        <div className="flex justify-around mt-4">
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="green-button px-4 py-2 rounded-md"
            >
              قبلی
            </button>
          )}
          <button
            onClick={() => handleNext()}
            className="green-button px-4 py-2 rounded-md"
          >
            {currentStep < steps.length - 1 ? 'بعدی' : 'پایان'}
          </button>
          <button
            onClick={handleSkip}
            className="green-button px-4 py-2 rounded-md"
          >
            رد کردن
          </button>
        </div>
      </div>
    </div>
  );
};

// New tutorial component for Mosaheh
export function MosahehTutorial() {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="tutorial-container bg-white p-6 rounded-lg shadow-xl">
      <h2 className="text-2xl font-bold mb-4 text-emerald-700">راهنمای استفاده از مصحح</h2>
      {step === 1 && (
        <div className="tutorial-step">
          <h3 className="text-xl font-semibold mb-2">مرحله 1: ورود اطلاعات</h3>
          <p className="text-gray-700 mb-4">ابتدا، تعداد سوالات صحیح، غلط و نزده خود را در فیلدهای مربوطه وارد کنید. همچنین می‌توانید نمره خام خود را نیز وارد نمایید.</p>
          {/* <Image src="/img/tutorial-mosaheh-step1.png" alt="ورود اطلاعات مصحح" width={500} height={300} className="rounded-md shadow-sm mb-4" /> */}
          <button onClick={nextStep} className="bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600 transition duration-300">مرحله بعدی</button>
        </div>
      )}
      {step === 2 && (
        <div className="tutorial-step">
          <h3 className="text-xl font-semibold mb-2">مرحله 2: مشاهده نتایج</h3>
          <p className="text-gray-700 mb-4">پس از وارد کردن اطلاعات، سیستم به صورت خودکار درصد و تراز شما را محاسبه و نمایش می‌دهد. می‌توانید جزئیات محاسبه را نیز مشاهده کنید.</p>
          {/* <Image src="/img/tutorial-mosaheh-step2.png" alt="نتایج مصحح" width={500} height={300} className="rounded-md shadow-sm mb-4" /> */}
          <div className="flex justify-between">
            <button onClick={prevStep} className="bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition duration-300">قبلی</button>
            <button onClick={nextStep} className="bg-emerald-500 text-white px-4 py-2 rounded-md hover:bg-emerald-600 transition duration-300">مرحله بعدی</button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="tutorial-step">
          <h3 className="text-xl font-semibold mb-2">مرحله 3: نکات تکمیلی</h3>
          <p className="text-gray-700 mb-4">برای بهترین استفاده، مطمئن شوید که اطلاعات را دقیق وارد می‌کنید. در صورت نیاز به راهنمایی بیشتر، با پشتیبانی تست یارا تماس بگیرید.</p>
          <InformationCircleIcon className="h-12 w-12 text-blue-500 mb-4 mx-auto" />
          <button onClick={() => setStep(1)} className="bg-indigo-500 text-white px-4 py-2 rounded-md hover:bg-indigo-600 transition duration-300">شروع مجدد</button>
        </div>
      )}
    </div>
  );
}

/*
FAQ نمونه برای مصحح تست یارا (پرهام می‌تواند این را در بلاگ یا صفحات FAQ قرار دهد):

### سوالات متداول در مورد مصحح تست یارا

**۱. مصحح تست یارا چیست؟**
مصحح تست یارا ابزاری هوشمند است که به شما کمک می‌کند تا به سرعت و با دقت تست‌های کنکور خود را تصحیح کرده و درصد و تراز تقریبی خود را محاسبه کنید. این ابزار با دریافت تعداد سوالات صحیح، غلط و نزده، تحلیل دقیقی از عملکرد شما ارائه می‌دهد.

**۲. چگونه از مصحح استفاده کنم؟**
ابتدا در فیلدهای مشخص شده، تعداد سوالات صحیح، غلط و نزده خود را وارد کنید. می‌توانید نمره خام خود را نیز وارد نمایید. پس از ورود اطلاعات، سیستم به صورت خودکار درصد و تراز شما را محاسبه و نمایش خواهد داد.

**۳. آیا نتایج مصحح دقیق است؟**
نتایج ارائه شده توسط مصحح بر اساس الگوریتم‌های استاندارد و داده‌های کنکور سال‌های گذشته تخمین زده می‌شود. این نتایج بسیار نزدیک به واقعیت است اما برای تخمین رتبه و تراز نهایی، ابزار «تخمین رتبه و تراز» توصیه می‌شود.

**۴. آیا می‌توانم نتایج را ذخیره کنم؟**
در حال حاضر, قابلیت ذخیره مستقیم نتایج در مصحح وجود ندارد. اما می‌توانید از نتایج اسکرین‌شات گرفته یا آن را یادداشت کنید.

**۵. در صورت بروز مشکل چه کنم؟**
در صورت بروز هرگونه مشکل یا سوال، می‌توانید از طریق لینک «ارسال بازخورد» در فوتر سایت با ما در تماس باشید. تیم پشتیبانی تست یارا آماده پاسخگویی به شماست.
*/
