
import os
import sys

os.environ["KERAS_BACKEND"] = "tensorflow"

import tensorflow as tf
import keras
import numpy as np
import PIL

print("=== RetinaScan AI Environment ===")

print("Python:", sys.version.split()[0])
print("TensorFlow:", tf.__version__)
print("Keras:", keras.__version__)
print("NumPy:", np.__version__)
print("Pillow:", PIL.__version__)

print("\n=== Hardware ===")
print("CPU:", tf.config.list_physical_devices("CPU"))
print("GPU:", tf.config.list_physical_devices("GPU"))

print("\n=== TensorFlow Test ===")

a = tf.constant([1, 2, 3])
b = tf.constant([4, 5, 6])

result = tf.add(a, b)

print("Result:", result.numpy())

assert result.numpy().tolist() == [5, 7, 9]
assert keras.backend.backend() == "tensorflow"

print("\nEnvironment successfully configured!")
