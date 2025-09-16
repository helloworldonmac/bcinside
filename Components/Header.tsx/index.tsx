"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react"; // 아이콘 라이브러리

export default function Header() {
	// 검색창 포커스 상태를 관리하는 state
	const [isSearchFocused, setIsSearchFocused] = useState(false);
	// 검색어 입력을 관리하는 state
	const [searchTerm, setSearchTerm] = useState("");
	const [searchHistory, setSearchHistory] = useState([
		"리액트 꿀팁",
		"Next.js 14 버전 변경점",
		"Tailwind CSS 중앙 정렬",
		"모던 자바스크립트",
	]);

	// 검색창과 검색기록 영역을 포함하는 div를 참조하기 위한 ref
	const searchContainerRef = useRef<HTMLDivElement>(null);

	// 외부 클릭 감지를 위한 useEffect
	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				searchContainerRef.current &&
				!searchContainerRef.current.contains(event.target as Node)
			) {
				setIsSearchFocused(false);
			}
		}
		// 이벤트 리스너 등록
		document.addEventListener("mousedown", handleClickOutside);
		// 컴포넌트가 언마운트될 때 이벤트 리스너 제거
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [searchContainerRef]);

	return (
		<header className="bg-white border-b border-gray-200 sticky top-0 z-50">
			<div className="container mx-auto px-4">
				<div className="flex justify-between items-center h-16">
					{/* 로고 */}
					<Link
						href="/"
						className="text-2xl font-bold tracking-tighter"
						style={{ color: "#171717" }}
					>
						<span style={{ color: "#F97316" }}>bc</span>inside
					</Link>

					{/* 검색창과 검색기록 영역 */}
					<div className="relative w-full max-w-md" ref={searchContainerRef}>
						<div className="relative">
							<input
								type="text"
								placeholder="관심있는 내용을 검색해보세요!"
								className="w-full pl-10 pr-4 py-2 border rounded-full focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all duration-300 text-black"
								onFocus={() => setIsSearchFocused(true)}
								value={searchTerm}
								onChange={(e) => setSearchTerm(e.target.value)}
							/>
							<Search
								className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
								size={20}
							/>
						</div>

						{/* 검색창 포커스 시 나타나는 이전 기록 */}
						{isSearchFocused && (
							<div className="absolute top-full mt-2 w-full bg-white border rounded-lg shadow-lg overflow-hidden animate-fade-in-down-custom">
								<div className="p-4">
									<h3 className="font-semibold text-sm text-gray-600 mb-2">
										최근 검색어
									</h3>
									{searchHistory.length > 0 ? (
										<ul>
											{searchHistory.map((item, index) => (
												<li
													key={index}
													className="flex justify-between items-center py-2 hover:bg-gray-100 rounded-md cursor-pointer group"
													onClick={(e) => {
														//버그해결 : x버튼 눌러도 searchTerm 바뀜
														setSearchTerm(item);
														console.log(item);
													}}
												>
													<span className="text-gray-800 text-sm ml-2">
														{item}
													</span>
													<button className="text-gray-400 hover:text-gray-800 mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
														<X
															size={16}
															onClick={() => {
																setSearchHistory((state) => {
																	let arr = [...state];
																	state[index] === item
																		? arr.splice(index, 1)
																		: undefined;
																	return arr;
																});
															}}
														/>
													</button>
												</li>
											))}
										</ul>
									) : (
										<p className="text-center text-sm text-gray-500 py-4">
											최근 검색 기록이 없습니다.
										</p>
									)}
								</div>
							</div>
						)}
					</div>

					{/* 오른쪽 메뉴 (로그인, 회원가입 등) - 필요시 추가 */}
					<div className="hidden md:flex items-center space-x-4">
						<button className="font-semibold text-gray-600 hover:text-orange-500">
							로그인
						</button>
						<button className="bg-orange-500 text-white font-bold py-2 px-4 rounded-full hover:bg-orange-600 transition-colors">
							회원가입
						</button>
					</div>
				</div>
			</div>
		</header>
	);
}
