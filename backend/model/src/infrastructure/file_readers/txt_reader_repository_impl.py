from domain.repositories.file_reader_repository import FileReaderRepository
from domain.entities.file import File

from io import BytesIO


class TXTReaderRepositoryImpl(FileReaderRepository):
    def read(self, file_bytes: bytes) -> File:
        file_stream = BytesIO(file_bytes)

        content = file_stream.read().decode("utf-8")
        size = len(file_bytes)

        return File(content=content, size=size)
