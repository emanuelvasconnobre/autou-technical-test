from domain.repositories.file_reader_repository import FileReaderRepository
from domain.entities.file import File

from io import BytesIO
from PyPDF2 import PdfReader

class PDFReaderRepositoryImpl(FileReaderRepository):
    def read(self, file_bytes: bytes) -> File:
        file_stream = BytesIO(file_bytes)
        reader = PdfReader(file_stream)
        
        content = " ".join(page.extract_text() for page in reader.pages)
        size = len(file_bytes)

        return File(content=content, size=size)