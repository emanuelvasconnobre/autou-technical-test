from abc import ABC, abstractmethod
from typing import List

from ..entities.classification import Classification
from ..entities.suggestion import Suggestion
from ..entities.email import Email

class ClassificationRepository(ABC):
    @abstractmethod
    def classify(self, emailData: Email) -> Classification:
        pass

    @abstractmethod
    def generate_suggestions(self, emailData: Email) -> List[Suggestion]:
        pass
