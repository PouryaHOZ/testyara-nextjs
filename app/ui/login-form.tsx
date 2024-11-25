'use client';
import {UserCircleIcon , LockClosedIcon } from '@heroicons/react/24/solid'
import {useState, useActionState } from 'react';

function FormInput({ph, type, value}:{ph:string, type:string, value:string}){
	const a = () => {
		switch(type){
		case '0':
		return 'submit';
		break;
		case '1':
		return 'password';
		break;
		case '2':
		return 'mail';
		break;
		case '3':
		return 'checkbox';
		break;
		default:
		return 'text';
		break;
	}}
	return(<input className='green-input rounded-xl shadow-sm p-2 m-2' placeholder={ph} value={value} type={a()}/>)
}


export default function LoginForm() {
	const [showPassword, changeShowPassword] = useState(false)
	
	return(<form className="mx-auto rounded-xl w-72 h-fit bg-emerald-300 container shadow-lg top-1/2 -translate-y-1/2 right-1/2 translate-x-1/2 absolute overflow-clip">
		<div className='flex-col flex justify-center'>
			<h1 className="text-2xl  text-center my-3">برای ادامه وارد شوید</h1>
			<div className="bg-emerald-50 flex-col justify-center flex px-2 pt-8 pb-6 ">
				<div className='relative m-2'><UserCircleIcon className='inline-block size-5 ml-1'/><input name="number" className='green-input rounded-xl shadow-sm p-2' required placeholder='شماره (09xxxxxxxxx)' type='text'/></div>
				<div className='relative m-2'><LockClosedIcon className='inline-block size-5 ml-1'/><input name='password' className='green-input rounded-xl shadow-sm p-2' required placeholder='رمزعبور' type={showPassword?'text':'password'}/></div>
				<label className="text-left m-2 ml-3">نمایش رمزعبور <input type='checkbox' name='checkbox' onChange={(e)=>{changeShowPassword(!showPassword)}} className='green-select'/></label>
				<button className='green-button m-2 mx-auto w-28' type="submit">ورود</button>
				{false && (
					<>
						<p className="text-sm text-red-500"></p>
					</>
				)}
			</div>
		</div>
	</form>);
}