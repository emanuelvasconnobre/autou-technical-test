from ..entities.file import File

from abc import ABC, abstractmethod

class FileReaderRepository(ABC):
    @abstractmethod
    def read(self, file_bytes: bytes) -> File:
        pass