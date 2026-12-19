"""Swap a verified build and the served directory on the same Linux filesystem."""
import ctypes
import os
import sys

source, target = sys.argv[1:]
for path in (source, target):
    if os.path.islink(path):
        raise ValueError('Expected a directory, got a symlink')
if not os.path.isfile(os.path.join(source, 'index.html')):
    raise ValueError('Missing index.html')
if not os.path.exists(target):
    os.rename(source, target)
else:
    libc = ctypes.CDLL(None, use_errno=True)
    AT_FDCWD, RENAME_EXCHANGE = -100, 2
    if libc.renameat2(AT_FDCWD, os.fsencode(source), AT_FDCWD,
                      os.fsencode(target), RENAME_EXCHANGE):
        code = ctypes.get_errno()
        raise OSError(code, os.strerror(code))
