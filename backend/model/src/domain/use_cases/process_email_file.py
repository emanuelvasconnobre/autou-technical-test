from domain.entities.email import Email
from domain.repositories.file_reader_repository import FileReaderRepository

class ProcessEmailFileUseCase:
    def __init__(self, reader: FileReaderRepository):
        self.reader = reader

    def execute(self, file_bytes: bytes, subject: str = "") -> Email:
        file_entity = self.reader.read(file_bytes)
        word_count = len(file_entity.content.split())
        return Email(text=file_entity.content, subject=subject, word_count=word_count)