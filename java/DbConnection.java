import java.sql.*;
public class Dbconnection{
    public static void main(String[] args){
        //1.Connecting to the data base
        //URL,username,password
        try{
        String url = System.getenv().getOrDefault("DB_URL", "jdbc:mysql://localhost:3306/sample_db");
        String user = System.getenv().getOrDefault("DB_USER", "root");
        String pass = System.getenv().getOrDefault("DB_PASSWORD", "");
        if (pass.isEmpty()) {
            System.out.println("Set DB_PASSWORD environment variable before running.");
            return;
        }
        Connection con=DriverManager.getConnection(url,user,pass);
        if(con!=null)System.out.println("Successfully Connected");
        }
        catch(SQLException e){
            System.out.println(e);
        }
    }
}
//java -classpath";connector path"filename