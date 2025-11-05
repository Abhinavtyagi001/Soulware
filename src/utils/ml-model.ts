import { UserInfo } from '../components/OnboardingForm';

// Custom Neural Network Implementation (Pure TypeScript)
// No external ML libraries - demonstrates ML fundamentals from scratch!

class Matrix {
  rows: number;
  cols: number;
  data: number[][];

  constructor(rows: number, cols: number) {
    this.rows = rows;
    this.cols = cols;
    this.data = Array(rows).fill(0).map(() => Array(cols).fill(0));
  }

  static fromArray(arr: number[]): Matrix {
    const m = new Matrix(arr.length, 1);
    for (let i = 0; i < arr.length; i++) {
      m.data[i][0] = arr[i];
    }
    return m;
  }

  toArray(): number[] {
    const arr: number[] = [];
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        arr.push(this.data[i][j]);
      }
    }
    return arr;
  }

  randomize(): void {
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        this.data[i][j] = Math.random() * 2 - 1; // Range: -1 to 1
      }
    }
  }

  static multiply(a: Matrix, b: Matrix): Matrix {
    if (a.cols !== b.rows) {
      console.error('Columns of A must match rows of B.');
      throw new Error('Matrix dimension mismatch');
    }
    const result = new Matrix(a.rows, b.cols);
    for (let i = 0; i < result.rows; i++) {
      for (let j = 0; j < result.cols; j++) {
        let sum = 0;
        for (let k = 0; k < a.cols; k++) {
          sum += a.data[i][k] * b.data[k][j];
        }
        result.data[i][j] = sum;
      }
    }
    return result;
  }

  add(n: number | Matrix): void {
    if (n instanceof Matrix) {
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] += n.data[i][j];
        }
      }
    } else {
      for (let i = 0; i < this.rows; i++) {
        for (let j = 0; j < this.cols; j++) {
          this.data[i][j] += n;
        }
      }
    }
  }

  map(func: (val: number, i: number, j: number) => number): Matrix {
    const result = new Matrix(this.rows, this.cols);
    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.cols; j++) {
        result.data[i][j] = func(this.data[i][j], i, j);
      }
    }
    return result;
  }
}

// Activation functions
function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

function relu(x: number): number {
  return Math.max(0, x);
}

function softmax(arr: number[]): number[] {
  const maxVal = Math.max(...arr);
  const exps = arr.map(x => Math.exp(x - maxVal)); // Subtract max for numerical stability
  const sumExps = exps.reduce((a, b) => a + b, 0);
  return exps.map(x => x / sumExps);
}

// Simple Neural Network Class
class NeuralNetwork {
  inputNodes: number;
  hiddenNodes1: number;
  hiddenNodes2: number;
  hiddenNodes3: number;
  outputNodes: number;

  weightsIH1: Matrix;
  weightsH1H2: Matrix;
  weightsH2H3: Matrix;
  weightsH3O: Matrix;

  biasH1: Matrix;
  biasH2: Matrix;
  biasH3: Matrix;
  biasO: Matrix;

  constructor(inputNodes: number, hidden1: number, hidden2: number, hidden3: number, outputNodes: number) {
    this.inputNodes = inputNodes;
    this.hiddenNodes1 = hidden1;
    this.hiddenNodes2 = hidden2;
    this.hiddenNodes3 = hidden3;
    this.outputNodes = outputNodes;

    // Initialize weights
    this.weightsIH1 = new Matrix(this.hiddenNodes1, this.inputNodes);
    this.weightsH1H2 = new Matrix(this.hiddenNodes2, this.hiddenNodes1);
    this.weightsH2H3 = new Matrix(this.hiddenNodes3, this.hiddenNodes2);
    this.weightsH3O = new Matrix(this.outputNodes, this.hiddenNodes3);

    this.weightsIH1.randomize();
    this.weightsH1H2.randomize();
    this.weightsH2H3.randomize();
    this.weightsH3O.randomize();

    // Initialize biases
    this.biasH1 = new Matrix(this.hiddenNodes1, 1);
    this.biasH2 = new Matrix(this.hiddenNodes2, 1);
    this.biasH3 = new Matrix(this.hiddenNodes3, 1);
    this.biasO = new Matrix(this.outputNodes, 1);

    this.biasH1.randomize();
    this.biasH2.randomize();
    this.biasH3.randomize();
    this.biasO.randomize();
  }

  predict(inputArray: number[]): number[] {
    // Input layer
    const inputs = Matrix.fromArray(inputArray);

    // Hidden layer 1 (ReLU)
    const hidden1 = Matrix.multiply(this.weightsIH1, inputs);
    hidden1.add(this.biasH1);
    const hidden1Activated = hidden1.map(relu);

    // Hidden layer 2 (ReLU)
    const hidden2 = Matrix.multiply(this.weightsH1H2, hidden1Activated);
    hidden2.add(this.biasH2);
    const hidden2Activated = hidden2.map(relu);

    // Hidden layer 3 (ReLU)
    const hidden3 = Matrix.multiply(this.weightsH2H3, hidden2Activated);
    hidden3.add(this.biasH3);
    const hidden3Activated = hidden3.map(relu);

    // Output layer (linear, will apply softmax later)
    const output = Matrix.multiply(this.weightsH3O, hidden3Activated);
    output.add(this.biasO);

    const outputArray = output.toArray();
    
    // Apply softmax for probabilities
    return softmax(outputArray);
  }

  train(inputArray: number[], targetArray: number[], learningRate: number = 0.01): void {
    // Forward pass
    const inputs = Matrix.fromArray(inputArray);
    
    const hidden1 = Matrix.multiply(this.weightsIH1, inputs);
    hidden1.add(this.biasH1);
    const hidden1Activated = hidden1.map(relu);

    const hidden2 = Matrix.multiply(this.weightsH1H2, hidden1Activated);
    hidden2.add(this.biasH2);
    const hidden2Activated = hidden2.map(relu);

    const hidden3 = Matrix.multiply(this.weightsH2H3, hidden2Activated);
    hidden3.add(this.biasH3);
    const hidden3Activated = hidden3.map(relu);

    const output = Matrix.multiply(this.weightsH3O, hidden3Activated);
    output.add(this.biasO);
    const outputs = output.toArray();
    const outputsActivated = softmax(outputs);

    // Calculate error (simple gradient descent)
    const targets = targetArray;
    const outputErrors: number[] = [];
    for (let i = 0; i < outputs.length; i++) {
      outputErrors.push(targets[i] - outputsActivated[i]);
    }

    // Simple weight updates (simplified backpropagation)
    for (let i = 0; i < this.weightsH3O.rows; i++) {
      for (let j = 0; j < this.weightsH3O.cols; j++) {
        const gradient = outputErrors[i] * hidden3Activated.data[j][0];
        this.weightsH3O.data[i][j] += learningRate * gradient;
      }
      this.biasO.data[i][0] += learningRate * outputErrors[i];
    }
  }
}

// Mental Health Risk Assessment ML Model
export class MentalHealthMLModel {
  private model: NeuralNetwork | null = null;
  private isModelReady = false;

  constructor() {
    this.initializeModel();
  }

  async initializeModel() {
    try {
      console.log('🧠 Initializing custom neural network...');
      
      // Create neural network: 17 inputs -> 32 -> 16 -> 8 -> 4 outputs
      // 17 inputs = 5 demographic features + 12 assessment responses
      this.model = new NeuralNetwork(17, 32, 16, 8, 4);
      
      console.log('📊 Generating training data...');
      await this.trainModel();
      
      this.isModelReady = true;
      console.log('✅ ML Model initialized and trained successfully!');
    } catch (error) {
      console.error('Error initializing ML model:', error);
      this.isModelReady = false;
    }
  }

  private generateTrainingData() {
    const numSamples = 500;
    const trainingData: Array<{ inputs: number[], outputs: number[] }> = [];

    for (let i = 0; i < numSamples; i++) {
      // Generate realistic synthetic data
      const age = Math.random() * 60 + 18;
      const gender = Math.random();
      const sleepScore = Math.random() * 5;
      const exerciseScore = Math.random() * 5;
      const familySize = Math.random() * 10;
      
      // Generate correlated responses
      const baseStress = Math.random();
      const sleepImpact = (5 - sleepScore) / 5 * 0.3;
      const exerciseImpact = exerciseScore / 5 * -0.2;
      const ageImpact = age > 50 ? 0.1 : age < 25 ? 0.15 : 0;
      
      const riskLevel = Math.min(1, Math.max(0, baseStress + sleepImpact + exerciseImpact + ageImpact));
      
      // Generate assessment responses (12 questions)
      const responses = Array(12).fill(0).map(() => 
        Math.floor(riskLevel * 3 + Math.random() * 0.5)
      );
      
      const inputs = [
        age / 100,
        gender,
        sleepScore / 5,
        exerciseScore / 5,
        familySize / 10,
        ...responses.map(r => r / 3)
      ];

      // Calculate severity (updated thresholds for 12 questions - max score is 36)
      const totalScore = responses.reduce((a, b) => a + b, 0);
      let outputs: number[];
      if (totalScore <= 12) {
        outputs = [1, 0, 0, 0]; // minimal
      } else if (totalScore <= 21) {
        outputs = [0, 1, 0, 0]; // mild
      } else if (totalScore <= 27) {
        outputs = [0, 0, 1, 0]; // moderate
      } else {
        outputs = [0, 0, 0, 1]; // severe
      }
      
      trainingData.push({ inputs, outputs });
    }

    return trainingData;
  }

  private async trainModel() {
    if (!this.model) return;

    const trainingData = this.generateTrainingData();
    const epochs = 30;
    
    console.log(`🎓 Training for ${epochs} epochs on ${trainingData.length} samples...`);
    
    for (let epoch = 0; epoch < epochs; epoch++) {
      // Shuffle training data
      const shuffled = trainingData.sort(() => Math.random() - 0.5);
      
      let totalLoss = 0;
      let correct = 0;
      
      for (const sample of shuffled) {
        // Train
        this.model.train(sample.inputs, sample.outputs, 0.01);
        
        // Calculate accuracy
        const prediction = this.model.predict(sample.inputs);
        const predictedClass = prediction.indexOf(Math.max(...prediction));
        const actualClass = sample.outputs.indexOf(1);
        
        if (predictedClass === actualClass) correct++;
        
        // Calculate loss (cross-entropy)
        const loss = -sample.outputs.reduce((sum, target, i) => 
          sum + target * Math.log(Math.max(prediction[i], 1e-10)), 0
        );
        totalLoss += loss;
      }
      
      const accuracy = (correct / trainingData.length) * 100;
      const avgLoss = totalLoss / trainingData.length;
      
      if (epoch % 10 === 0) {
        console.log(`Epoch ${epoch}: loss = ${avgLoss.toFixed(4)}, accuracy = ${accuracy.toFixed(2)}%`);
      }
    }
    
    console.log('✅ Training complete!');
  }

  private encodeUserInfo(userInfo: UserInfo): number[] {
    const age = parseFloat(userInfo.age) / 100;
    
    const genderMap: { [key: string]: number } = {
      'male': 0,
      'female': 0.5,
      'non-binary': 0.75,
      'prefer-not-to-say': 0.25
    };
    const gender = genderMap[userInfo.gender] || 0.5;

    const sleepMap: { [key: string]: number } = {
      'less-than-4': 1,
      '4-6': 2,
      '6-8': 4,
      '8-10': 5,
      'more-than-10': 3
    };
    const sleepScore = (sleepMap[userInfo.sleepHours] || 3) / 5;

    const exerciseMap: { [key: string]: number } = {
      'never': 0,
      '1-2': 1,
      '3-4': 3,
      '5-7': 4,
      'daily': 5
    };
    const exerciseScore = (exerciseMap[userInfo.exerciseFrequency] || 2) / 5;

    const familySize = parseFloat(userInfo.familyMembers) / 10;

    return [age, gender, sleepScore, exerciseScore, familySize];
  }

  async predict(userInfo: UserInfo, responses: number[]): Promise<{
    severity: string;
    confidence: number;
    probabilities: { [key: string]: number };
    riskFactors: string[];
  }> {
    if (!this.isModelReady || !this.model) {
      return this.ruleBasedFallback(responses);
    }

    try {
      const userFeatures = this.encodeUserInfo(userInfo);
      const normalizedResponses = responses.map(r => r / 3);
      const features = [...userFeatures, ...normalizedResponses];

      const prediction = this.model.predict(features);

      const probabilities = {
        minimal: prediction[0] * 100,
        mild: prediction[1] * 100,
        moderate: prediction[2] * 100,
        severe: prediction[3] * 100
      };

      const maxProb = Math.max(...prediction);
      const maxIndex = prediction.indexOf(maxProb);
      const severities = ['minimal', 'mild', 'moderate', 'severe'];
      const severity = severities[maxIndex];

      const riskFactors = this.identifyRiskFactors(userInfo, responses);

      console.log('🎯 ML Prediction:', { severity, confidence: maxProb * 100, probabilities });

      return {
        severity,
        confidence: maxProb * 100,
        probabilities,
        riskFactors
      };
    } catch (error) {
      console.error('Error making prediction:', error);
      return this.ruleBasedFallback(responses);
    }
  }

  private ruleBasedFallback(responses: number[]): {
    severity: string;
    confidence: number;
    probabilities: { [key: string]: number };
    riskFactors: string[];
  } {
    const score = responses.reduce((sum, r) => sum + r, 0);
    let severity = 'minimal';
    if (score > 27) severity = 'severe';
    else if (score > 21) severity = 'moderate';
    else if (score > 12) severity = 'mild';

    return {
      severity,
      confidence: 85,
      probabilities: {
        minimal: severity === 'minimal' ? 85 : 5,
        mild: severity === 'mild' ? 85 : 5,
        moderate: severity === 'moderate' ? 85 : 5,
        severe: severity === 'severe' ? 85 : 5
      },
      riskFactors: []
    };
  }

  private identifyRiskFactors(userInfo: UserInfo, responses: number[]): string[] {
    const factors: string[] = [];

    if (userInfo.sleepHours === 'less-than-4' || userInfo.sleepHours === '4-6') {
      factors.push('Insufficient sleep (major risk factor)');
    }

    if (userInfo.exerciseFrequency === 'never' || userInfo.exerciseFrequency === '1-2') {
      factors.push('Low physical activity');
    }

    const age = parseFloat(userInfo.age);
    if (age < 25) {
      factors.push('Young adult age group (higher vulnerability)');
    }

    // Analyze mood indicators (questions 1, 2, potentially 6, 11)
    const moodScores = [responses[0], responses[1]];
    if (responses[5]) moodScores.push(responses[5]); // Question 6 if exists
    if (responses[10] && !userInfo.hasDebtOrLoan && userInfo.hasChildren !== "yes") {
      moodScores.push(responses[10]); // Question 11 if it's the mood question
    }
    const totalMoodScore = moodScores.reduce((a, b) => a + b, 0);
    if (totalMoodScore >= 6) {
      factors.push('Significant mood disturbances');
    }
    
    // Analyze anxiety indicators (questions 3-5)
    const anxietyScores = [responses[2], responses[3]];
    if (responses[4]) anxietyScores.push(responses[4]);
    const totalAnxietyScore = anxietyScores.reduce((a, b) => a + b, 0);
    if (totalAnxietyScore >= 5) {
      factors.push('High anxiety levels');
    }
    
    // Analyze stress indicators (questions 9-11)
    const stressScores = [];
    if (responses[8]) stressScores.push(responses[8]);
    if (responses[9]) stressScores.push(responses[9]);
    if (responses[10]) stressScores.push(responses[10]);
    const totalStressScore = stressScores.reduce((a, b) => a + b, 0);
    if (totalStressScore >= 5) {
      factors.push('Chronic stress indicators');
    }
    
    // Check social/relationship (questions 7-8)
    if (responses[6] !== undefined && responses[7] !== undefined) {
      const socialScore = responses[6] + responses[7];
      if (socialScore >= 4) {
        factors.push('Social or relationship concerns');
      }
    }
    
    // Check sleep quality (question 12)
    if (responses[11] !== undefined && responses[11] >= 2) {
      factors.push('Poor sleep quality');
    }

    // Check for financial stress
    if (userInfo.hasDebtOrLoan === 'yes' && responses[10] !== undefined && responses[10] >= 2) {
      factors.push('Significant financial stress');
    }

    return factors;
  }

  isReady(): boolean {
    return this.isModelReady;
  }
}

let modelInstance: MentalHealthMLModel | null = null;

export function getMLModel(): MentalHealthMLModel {
  if (!modelInstance) {
    modelInstance = new MentalHealthMLModel();
  }
  return modelInstance;
}
