from dataclasses import dataclass, field


@dataclass(frozen=True)
class Section:
    heading: str
    text: str


@dataclass(frozen=True)
class Document:
    id: str
    source: str
    kind: str
    title: str
    lang: str
    trust: str
    sections: tuple[Section, ...]
    topic: str | None = None
    url: str | None = None
    path: str | None = None
    links: tuple[str, ...] = ()


@dataclass(frozen=True)
class Question:
    id: str
    source: str
    block: str
    level: int
    lang: str
    question: str
    answer: str
    explanation: str
    trust: str
    options: tuple[dict, ...] = ()


@dataclass(frozen=True)
class Chunk:
    document_id: str
    position: int
    heading: str
    text: str


@dataclass(frozen=True)
class ImportedAnswer:
    question_id: str
    answered_at: str
    rating: str
    note: str


@dataclass
class Content:
    documents: list[Document] = field(default_factory=list)
    questions: list[Question] = field(default_factory=list)
    answers: list[ImportedAnswer] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)

    def extend(self, other: "Content") -> None:
        self.documents += other.documents
        self.questions += other.questions
        self.answers += other.answers
        self.warnings += other.warnings
