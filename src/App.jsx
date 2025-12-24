import { useState } from "react";
import "./App.css";

function App() {
  // Inputs
  const [amountDue, setAmountDue] = useState("");
  const [amountReceived, setAmountReceived] = useState("");

  // 11 required calculated values
  const [changeDue, setChangeDue] = useState(0);
  const [twenties, setTwenties] = useState(0);
  const [tens, setTens] = useState(0);
  const [fives, setFives] = useState(0);
  const [ones, setOnes] = useState(0);
  const [quarters, setQuarters] = useState(0);
  const [dimes, setDimes] = useState(0);
  const [nickels, setNickels] = useState(0);
  const [pennies, setPennies] = useState(0);

  function calculate() {
    const due = Number(amountDue);
    const received = Number(amountReceived);

    // changeDue = amountReceived - amountDue
    const diff = received - due;
    setChangeDue(diff);

    // Reset denominations by default
    setTwenties(0);
    setTens(0);
    setFives(0);
    setOnes(0);
    setQuarters(0);
    setDimes(0);
    setNickels(0);
    setPennies(0);

    // If not enough money (or exact), no denominations to dispense
    if (!Number.isFinite(diff) || diff <= 0) return;

    // Work in cents to avoid floating point errors
    let cents = Math.round(diff * 100);

    const t20 = Math.floor(cents / 2000);
    cents %= 2000;

    const t10 = Math.floor(cents / 1000);
    cents %= 1000;

    const t5 = Math.floor(cents / 500);
    cents %= 500;

    const t1 = Math.floor(cents / 100);
    cents %= 100;

    const q = Math.floor(cents / 25);
    cents %= 25;

    const d = Math.floor(cents / 10);
    cents %= 10;

    const n = Math.floor(cents / 5);
    cents %= 5;

    const p = cents;

    // ✅ setState with calculated values
    setTwenties(t20);
    setTens(t10);
    setFives(t5);
    setOnes(t1);
    setQuarters(q);
    setDimes(d);
    setNickels(n);
    setPennies(p);
  }

  return (
    <div className="container">
      <h1>Change Calculator</h1>
      <p className="lead">Enter an amount due and amount received to calculate change.</p>

      <div className="row">
        {/* Left side: inputs */}
        <div className="col-sm-4">
          <div className="panel panel-default">
            <div className="panel-heading">
              <strong>Calculator</strong>
            </div>
            <div className="panel-body">
              <div className="form-group">
                <label htmlFor="amountDue">How much is due?</label>
                <input
                  id="amountDue"
                  data-testid="amountDue"
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={amountDue}
                  onChange={(e) => setAmountDue(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="amountReceived">How much was received?</label>
                <input
                  id="amountReceived"
                  data-testid="amountReceived"
                  type="number"
                  step="0.01"
                  className="form-control"
                  value={amountReceived}
                  onChange={(e) => setAmountReceived(e.target.value)}
                />
              </div>

              <button
                type="button"
                data-testid="calculate"
                className="btn btn-primary btn-block"
                onClick={calculate}
              >
                Calculate
              </button>
            </div>
          </div>
        </div>

        {/* Right side: output */}
        <div className="col-sm-8">
          {/* Alerts */}
          {changeDue > 0 && (
            <div className="alert alert-success">
              The total change due is ${changeDue.toFixed(2)}
            </div>
          )}

          {changeDue < 0 && (
            <div className="alert alert-danger">
              Additional money owed is ${Math.abs(changeDue).toFixed(2)}
            </div>
          )}

          {/* Denominations grid (with required data-testids) */}
          <div className="row">
            <div className="col-sm-3">
              <div className="well">
                <h1>Twenties</h1>
                <p data-testid="twenties">{twenties}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Tens</h1>
                <p data-testid="tens">{tens}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Fives</h1>
                <p data-testid="fives">{fives}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Ones</h1>
                <p data-testid="ones">{ones}</p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-sm-3">
              <div className="well">
                <h1>Quarters</h1>
                <p data-testid="quarters">{quarters}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Dimes</h1>
                <p data-testid="dimes">{dimes}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Nickels</h1>
                <p data-testid="nickels">{nickels}</p>
              </div>
            </div>

            <div className="col-sm-3">
              <div className="well">
                <h1>Pennies</h1>
                <p data-testid="pennies">{pennies}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;



