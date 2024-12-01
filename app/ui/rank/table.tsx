//import {fetchUsersRanking} from '@/app/lib/actions';
export default async function Table({currentPage}:{currentPage:number}){
	//const usersRanking = await fetchUsersRanking();
	return (
			<table className="w-full table rounded-xl overflow-clip shadow-md ">
				<thead className='bg-indigo-50 shadow-sm'>
					<tr className="text-right ">
						<th className="p-3 w-10 py-4">رتبه</th>
						<th className="p-3 py-4">نام، نام خانوادگی</th>
						<th className="p-3 py-4">تراز کل</th>
					</tr>
				</thead>
				<tbody className="">
					{/* usersRanking.map((user,i)=>{
					return(<tr>
							<td className="p-3 py-4 bg-indigo-50">{(currentPage-1)*10 + i+1}</td>
							<td className="p-3 py-4">{user.name +' '+ user.lastname}</td>
							<td className="p-3 py-4">{Math.round((user.tarazFinals*1+user.tarazKonkour*1)/2)}</td>
						</tr>)
					})*/}
				</tbody>
			</table>
	)
}