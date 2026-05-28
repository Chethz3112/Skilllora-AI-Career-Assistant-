import logging
import sys

# Configure standard python logging to output to stdout with structured format
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    stream=sys.stdout
)

logger = logging.getLogger("skillora-ai")
