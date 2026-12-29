
from pypdf import PdfReader
from io import BytesIO


def extract_pdf_text(file_content: bytes):
    pdf = PdfReader(BytesIO(file_content))

    extracted_text = ""

    for page_number, page in enumerate(pdf.pages, start=1):
        page_text = page.extract_text() or ""
        extracted_text += f"\n{page_text}"

    return extracted_text.strip()
