import sys
from pathlib import Path
sys.path.insert(0, '/tmp/anim/cas/kit')
import anim
anim.build(Path('/tmp/anim/door/doorbell.html'), {}, duration=lambda s: 10.0, three=True, check=lambda s: None)
