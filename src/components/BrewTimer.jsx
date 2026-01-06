/**
 * BrewTimer Component
 * Interactive countdown timer for brewing steps.
 */

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { Colors } from '../config/colors';
import { Constants } from '../config/constants';

const BrewTimer = ({ initialSeconds, onComplete, autoStart = false }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isComplete, setIsComplete] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && seconds > 0) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            setIsComplete(true);
            Vibration.vibrate([0, 500, 200, 500]); // Haptic feedback
            onComplete && onComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, seconds, onComplete]);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setSeconds(initialSeconds);
    setIsRunning(false);
    setIsComplete(false);
  };

  const progress = ((initialSeconds - seconds) / initialSeconds) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.timerCircle}>
        <View
          style={[
            styles.progressFill,
            { height: `${progress}%` },
            isComplete && styles.progressComplete,
          ]}
        />
        <Text style={[styles.timerText, isComplete && styles.timerTextComplete]}>
          {formatTime(seconds)}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, isRunning && styles.buttonPause]}
          onPress={handleStartPause}
          disabled={isComplete}
        >
          <Text style={styles.buttonText}>
            {isComplete ? 'Done!' : isRunning ? 'Pause' : 'Start'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonReset]}
          onPress={handleReset}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: Constants.spacing.md,
  },
  timerCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: Colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: Colors.accent,
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.accent + '30',
  },
  progressComplete: {
    backgroundColor: Colors.success + '30',
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  timerTextComplete: {
    color: Colors.success,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: Constants.spacing.md,
    gap: Constants.spacing.sm,
  },
  button: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Constants.spacing.lg,
    paddingVertical: Constants.spacing.sm,
    borderRadius: Constants.borderRadius.md,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonPause: {
    backgroundColor: Colors.warning,
  },
  buttonReset: {
    backgroundColor: Colors.gray[400],
  },
  buttonText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
});

export default BrewTimer;
