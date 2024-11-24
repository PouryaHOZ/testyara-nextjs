'use client'
import {NavBttn} from '@/app/ui/nav-button';
import {useEffect} from 'react';
export default function LogBtn(){
	return(<NavBttn cn="absolute left-2 sm:left-5 text-sm" to='/login' title="ورود / ثبت نام"/>);
}