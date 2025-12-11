import Script from 'next/script';

const yektanetScriptUrl = `https://cdn.yektanet.com/superscript/7fLPCadc/native-testyara.ir-44289/yn_pub.js?v=${new Date().getFullYear().toString()}0${new Date().getMonth()}0${new Date().getDate()}0${new Date().getHours()}`;

export default function YektanetScript(){
    return(
        <Script id="yektanet-analytics" src={yektanetScriptUrl} strategy="afterInteractive" />
    )
}