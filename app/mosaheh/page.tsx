import { Metadata } from "next";
import MosahehClient from "../ui/mosaheh/client";

export const metadata: Metadata = {
	title:"مصحح",
};

export default function Mosaheh(){
    return(<MosahehClient/>)
}