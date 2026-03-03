"use client"

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation"
import { fetchNoteById } from "@/lib/api";
import { useRouter } from "next/navigation";
import Modal from "@/components/Modal/Modal";

const NotePeviewClient = () => {
	const { id } = useParams<{id: string}>();
	const { data: note } = useQuery({
		queryKey: ['note', id],
		queryFn: () => fetchNoteById({currentId: id}),
		refetchOnMount: false
	});

	const router = useRouter();
	const close = () => router.back();

	return (
		<Modal closeModal={close}>
			<h2>{note?.title}</h2>
			<p>{note?.content}</p>
		</Modal>
	)
}

export default NotePeviewClient;